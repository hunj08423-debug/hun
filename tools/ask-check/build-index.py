"""Rebuild offline E5 vectors after the public Korean catalog changes."""
from pathlib import Path
import json,sys,subprocess,hashlib,os
root=Path(__file__).resolve().parents[2]
tmp=root.parents[1]/'tmp'/'retrieval-e5'
sys.path.insert(0,str(root.parents[1]/'tmp'/'cc_q_libs'))
import numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
inputs=json.loads(subprocess.check_output([sys.argv[1] if len(sys.argv)>1 else "node",str(Path(__file__).with_name("index-input.cjs"))]))
model=tmp/'model_quantized.onnx'
if hashlib.sha256(model.read_bytes()).hexdigest()!='f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193':
    raise ValueError("Unknown model")
if hashlib.sha256((tmp/'tokenizer.json').read_bytes()).hexdigest()!='0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39':
    raise ValueError("Unknown tokenizer")
tokenizer=Tokenizer.from_file(str(tmp/'tokenizer.json'))
tokenizer.enable_truncation(max_length=256)
options=ort.SessionOptions()
options.intra_op_num_threads=5
session=ort.InferenceSession(str(model),options,providers=['CPUExecutionProvider'])
import time
limit=256
def encode(values,batch=16):
    start=time.perf_counter()
    tokenized=tokenizer.encode_batch(values)
    order=sorted(range(len(values)),key=lambda i:len(tokenized[i].ids))
    vectors=np.empty((len(values),384),np.float32)
    times=[]
    print('encoding',len(values),'max len',len(tokenized[order[-1]].ids),'limit hits',sum(len(t.ids)>=limit for t in tokenized),flush=True)
    for a in range(0,len(order),batch):
        b=order[a:a+batch]
        t0=time.perf_counter()
        width=len(tokenized[b[-1]].ids)
        ids=np.ones((len(b),width),np.int64)
        mask=np.zeros_like(ids)
        for j,i in enumerate(b):
            row=tokenized[i].ids
            ids[j,:len(row)]=row
            mask[j,:len(row)]=1
        d={'input_ids':ids,'attention_mask':mask,'token_type_ids':np.zeros_like(ids)}
        x=session.run(None,{f.name:d[f.name] for f in session.get_inputs()})[0]
        y=(x*mask[...,None].astype('float32')).sum(axis=1)/mask.sum(axis=1,keepdims=True)
        vectors[b]=y/np.linalg.norm(y,axis=1,keepdims=True)
        times.append((time.perf_counter()-t0)*1000)
        if (a+batch)%1008==0: print(a+batch,round(time.perf_counter()-start,1),flush=True)
    assert np.isfinite(vectors).all() and np.allclose(np.linalg.norm(vectors,axis=1),1,atol=1e-4)
    return vectors,{'s':round(time.perf_counter()-start,2),'median_ms':round(float(np.median(times)),2),'p95_ms':round(float(np.percentile(times,95)),2),'truncated':sum(bool(t.overflowing) for t in tokenized)}

x,_=encode(["passage: "+r["text"] for r in inputs])
raw=x.astype("<f4").tobytes()
checksum=hashlib.sha256(raw).hexdigest()
dest=root/'guide-model'
file=dest/('vectors-'+checksum[:14]+'.bin')
def replace(path, body):
    temp=path.with_name(path.name+'.'+str(os.getpid())+'.tmp')
    temp.write_bytes(body)
    os.replace(temp,path)
if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest()!=checksum:
    replace(file,raw)
data={"model":"e5-q8-v1","width":384,"sha256":checksum,
      "ids":[r['id'] for r in inputs],
      "catalog":hashlib.sha256(json.dumps(inputs,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()}
replace(dest/'index.json',json.dumps(data,ensure_ascii=False,separators=(',',':')).encode())
print(len(inputs),file.name)
