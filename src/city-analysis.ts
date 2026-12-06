/** Share derived results only during one synchronous, read-only UI update. */
const scopes=new WeakMap<object,Map<unknown,unknown>>();
export function withCityAnalysis<T>(city:object,read:()=>T):T{
 if(scopes.has(city))return read();
 scopes.set(city,new Map());try{return read();}finally{scopes.delete(city);}
}
export function reuseCityAnalysis<T>(city:object,key:unknown,read:()=>T):T{
 const scope=scopes.get(city);if(!scope)return read();
 if(scope.has(key))return scope.get(key) as T;
 const result=read();scope.set(key,result);return result;
}
