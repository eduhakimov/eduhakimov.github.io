import json,sys
for x in [x for x in json.load(open(sys.argv[1])) if x["daraja"]!="juda" or x.get("ishonch")=="yaxshi" and (x["jim"] or x["raqamJim"])]:
  if not x['ok'] or x['jim'] or x['ishonch']!='yaxshi' or x['raqamJim']: print(x['u'],x['daraja'],x.get('sabab'),'n',x['n'],'jim',x.get('jim'),{k:round(v,2) for k,v in (x.get('olchov') or {}).items()},{k:round(v,2) for k,v in x['sh'].items() if k!='urug'},[e for e in x.get('xato',[]) if e[0]=='JIM'][:3])
