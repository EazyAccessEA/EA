import json,glob,statistics,re,sys,collections
pref=sys.argv[1]
g=collections.defaultdict(list)
for f in glob.glob(f'lh/{pref}*.json'):
    m=re.match(r'lh/(.+)-([md])(\d)\.json',f)
    try: d=json.load(open(f))
    except: continue
    c=d.get('categories',{}); a=d.get('audits',{})
    if not c or c.get('performance',{}).get('score') is None: continue
    g[(m[1],m[2])].append((c['performance']['score']*100,c['accessibility']['score']*100,c['best-practices']['score']*100,c['seo']['score']*100,a['largest-contentful-paint']['numericValue']/1000,a['cumulative-layout-shift']['numericValue'],a['total-blocking-time']['numericValue']))
print('page vp n perf a11y bp seo lcp cls tbt')
for (p,v),runs in sorted(g.items()):
    med=[statistics.median(x) for x in zip(*runs)]
    print(f"{p:45} {v} {len(runs)} {med[0]:.0f} {med[1]:.0f} {med[2]:.0f} {med[3]:.0f} {med[4]:.2f} {med[5]:.3f} {med[6]:.0f}")
