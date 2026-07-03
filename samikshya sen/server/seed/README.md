Seed script for importing sample site data into MongoDB.

How to run:

1. Ensure MongoDB is running locally or set `MONGODB_URI` in your environment.
2. From the project root run:

```bash
node ./server/seed/seedSiteData.js
```

The script will insert sample Articles, Events, GalleryItems, and SuccessStories only if the respective collections are empty.
