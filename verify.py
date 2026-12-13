from pathlib import Path
import json
from collections import Counter, defaultdict
from datetime import datetime
root=Path(__file__).resolve().parents[1]
m,b,i=[json.loads((root/'data'/f'{n}.json').read_text()) for n in ('members','books','issues')]
mi={x['member_id'] for x in m}; bi={x['book_id']:x for x in b}
status=Counter(); fines=Counter(); books=Counter(); cats=Counter(); members=Counter()
for x in i:
 status[x['status']]+=1; fines[x['status']]+=x['fine_amount']; members[x['member_id']]+=1
 for y in x['books']:
  books[y['book_id']]+=y['quantity']; cats[bi[y['book_id']]['category']]+=y['quantity']
checks={ 'duplicate_member_ids':len(m)-len(mi),'duplicate_book_ids':len(b)-len(bi),'duplicate_issue_ids':len(i)-len({x['issue_id'] for x in i}), 'duplicate_emails':len(m)-len({x['email'] for x in m}), 'missing_member_refs':sum(x['member_id'] not in mi for x in i),'missing_book_refs':sum(y['book_id'] not in bi for x in i for y in x['books']), 'invalid_dates':sum(datetime.fromisoformat(x['due_date']['$date'])<=datetime.fromisoformat(x['issue_date']['$date']) for x in i), 'invalid_quantities':sum(y['quantity']<=0 for x in i for y in x['books']), 'negative_prices_or_stock':sum(x['price']<0 or x['copies_available']<0 for x in b), 'negative_fines':sum(x['fine_amount']<0 for x in i), 'null_values':sum(v is None for x in m+b+i for v in x.values())}
result={'counts':{'members':len(m),'books':len(b),'issues':len(i)},'validation':checks,'status_counts':dict(status),'charges_by_status':dict(fines),'total_charges':sum(fines.values()),'total_book_units':sum(books.values()),'book_ranking':[{'book_id':k,'title':bi[k]['title'],'units':v} for k,v in sorted(books.items(),key=lambda z:(-z[1],z[0]))], 'category_units':dict(sorted(cats.items(),key=lambda z:(-z[1],z[0]))),'member_issue_counts':dict(sorted(members.items()))}
(root/'verification/python_results.json').write_text(json.dumps(result,indent=2)); print(json.dumps(result,indent=2))
