from pathlib import Path
import json, hashlib, platform
import numpy as np, scipy, sklearn
from scipy.stats import binomtest
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
P=Path(__file__).resolve().parent
X,y=load_iris(return_X_y=True)

def pred(tr,te,cols,labels):
    return make_pipeline(StandardScaler(),KNeighborsClassifier(n_neighbors=1,algorithm='brute')).fit(X[tr][:,cols],labels).predict(X[te][:,cols])
def split(seed): return train_test_split(np.arange(len(y)),test_size=.4,stratify=y,random_state=seed)
def wilson(k,n):
    z=1.959963984540054; p=k/n; d=1+z*z/n; c=(p+z*z/(2*n))/d; h=z*np.sqrt(p*(1-p)/n+z*z/(4*n*n))/d
    return [float(c-h),float(c+h)]
def evaluate(seed):
    tr,te=split(seed); a=pred(tr,te,[0,1],y[tr])==y[te]; b=pred(tr,te,[2,3],y[tr])==y[te]
    return tr,te,a,b
tr,te,a,b=evaluate(1729); n=len(te); wins=int((b&~a).sum()); losses=int((a&~b).sum()); rng=np.random.default_rng(2718)
# 1-NN neighbors fixed by geometry; permuting training labels does not alter neighbors.
pipe=make_pipeline(StandardScaler(),KNeighborsClassifier(n_neighbors=1,algorithm='brute')).fit(X[tr][:,[2,3]],y[tr]); neigh=pipe[-1].kneighbors(pipe[0].transform(X[te][:,[2,3]]),return_distance=False).ravel()
assert np.array_equal(y[tr][neigh]==y[te],b)
perms=np.array([(rng.permutation(y[tr])[neigh]==y[te]).mean() for _ in range(1000)])
sens=[]
for seed in range(20):
    _,_,u,v=evaluate(seed);sens.append({'seed':seed,'sepal':int(u.sum()),'petal':int(v.sum()),'delta':int(v.sum()-u.sum())/len(u)})
result={'versions':{'python':platform.python_version(),'numpy':np.__version__,'scipy':scipy.__version__,'sklearn':sklearn.__version__},'shape':list(X.shape),'class_counts':np.bincount(y).tolist(),'missing':int(np.isnan(X).sum()),'unique_feature_rows':int(len(np.unique(X,axis=0))),'train':tr.tolist(),'test':te.tolist(),'train_test_overlap':len(set(tr)&set(te)),'identical_feature_rows_across_split':len(set(map(tuple,X[tr]))&set(map(tuple,X[te]))),'sepal':{'correct':int(a.sum()),'n':n,'accuracy':float(a.mean()),'wilson':wilson(int(a.sum()),n)},'petal':{'correct':int(b.sum()),'n':n,'accuracy':float(b.mean()),'wilson':wilson(int(b.sum()),n)},'paired':{'petal_only':wins,'sepal_only':losses,'both_correct':int((a&b).sum()),'both_wrong':int((~a&~b).sum()),'delta':float(b.mean()-a.mean()),'p':binomtest(wins,wins+losses,.5).pvalue if wins+losses else 1.},'permutation':{'n':len(perms),'mean':float(perms.mean()),'quantile_95':float(np.quantile(perms,.95)),'max':float(perms.max()),'at_least_observed':int((perms>=b.mean()).sum()),'monte_carlo_p':float((1+(perms>=b.mean()).sum())/(1+len(perms)))},'sensitivity':sens,'data_sha256':hashlib.sha256(X.astype('<f8').tobytes()+y.astype('<i8').tobytes()).hexdigest(),'protocol_sha256':hashlib.sha256((P/'protocolo.md').read_bytes()).hexdigest()}
(P/'resultados.json').write_text(json.dumps(result,indent=2)+'\n'); print(json.dumps({k:v for k,v in result.items() if k not in ('train','test','sensitivity')},indent=2));print('sens:',min(x['delta'] for x in sens),max(x['delta'] for x in sens),sum(x['delta']>0 for x in sens))
