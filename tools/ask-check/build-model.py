"""Build immutable browser assets from the same public model used by the evaluation.
Run fetch_model.py in the benchmark folder once. Only --download fetches ONNX Runtime.
"""
from pathlib import Path
import hashlib,json,base64,sys,tarfile,urllib.request
ROOT=Path(__file__).resolve().parents[2]
CACHE=ROOT.parents[1]/'tmp'/'retrieval-e5'
ASSETS=ROOT/'guide-model'/'e5-q8-v1'
def verify(data,sha):
    if hashlib.sha256(data).hexdigest()!=sha: raise ValueError("E5 digest mismatch")
def main():
    tar=CACHE/'onnxruntime-web-1.22.0.tgz'
    if not tar.exists() and '--download' in sys.argv:
        with urllib.request.urlopen('https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.22.0.tgz',timeout=90) as r: data=r.read()
        if base64.b64encode(hashlib.sha512(data).digest()).decode()!='Ud/+EBo6mhuaQWt/OjaOk0iNWjXqJoeeMFr6xQEERZdIZH2OWpGzuujz7lfuOBjUa6TEE/sc4nb7Da5dNL34fg==': raise ValueError("ORT digest mismatch")
        tar.write_bytes(data)
    if base64.b64encode(hashlib.sha512(tar.read_bytes()).digest()).decode()!='Ud/+EBo6mhuaQWt/OjaOk0iNWjXqJoeeMFr6xQEERZdIZH2OWpGzuujz7lfuOBjUa6TEE/sc4nb7Da5dNL34fg==': raise ValueError("ORT archive")
    ASSETS.mkdir(parents=True,exist_ok=True)
    with tarfile.open(tar,mode='r:gz') as arc:
        names=set(arc.getnames())
        for f in ['ort.wasm.min.mjs','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm']:
            p='package/dist/'+f
            if p not in names:raise ValueError(f)
            (ASSETS/f).write_bytes(arc.extractfile(p).read())
        for f in names:
            if f in ['package/LICENSE','package/LICENSE.txt','package/ThirdPartyNotices.txt','package/ThirdPartyNotices.md','package/LICENSE-MIT']: (ASSETS/Path(f).name).write_bytes(arc.extractfile(f).read())
        print([n for n in names if 'license' in n.lower()][:6])
    model=(CACHE/'model_quantized.onnx').read_bytes()
    verify(model,'f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193')
    size=16*1024*1024
    for num,offset in enumerate(range(0,len(model),size)):
        (ASSETS/('part'+str(num)+'.bin')).write_bytes(model[offset:offset+size])
    raw=(CACHE/'tokenizer.json').read_bytes()
    verify(raw,'0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39')
    vocab=json.loads(raw)['model']['vocab']
    (ASSETS/'pieces.json').write_text(json.dumps(vocab,ensure_ascii=False,separators=(',',':')),encoding='utf8')
    print(len(vocab),sum(f.stat().st_size for f in ASSETS.iterdir()))
if __name__=='__main__':main()
