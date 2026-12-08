# Botanical Taxonomy Quiz

Sporcle-style quizzes on seed plant taxonomy (APG IV; gymnosperms per Christenhusz et al. 2011): place orders on the phylogeny, name each order's families, and sort species and families into clades, orders and families.

Run it locally:

```
python3 -m http.server 8765
```

then open http://localhost:8765. Quiz data lives in `quizzes.js`; images are each taxon's lead image from Wikipedia, loaded at runtime.
