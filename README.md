# Demo Sites
Each folder is a self-contained React+Vite demo, built with relative base ('./') + hash routing so it can be served from demo.balkrishnainfotech.com/<folder>/ on the Ubuntu server.
Folders: nicks-events, triangle-event, bhavika-makeup-studio, madhuram, label-ayura, jigyasha-chauhan-makeup, rudra-tattoos, prince-photography, party-pittaraa, jahnavi-dance-classes, pixelcart (PixelCart own website)
Build each: cd <folder> && npm install && npm run build  -> serve dist/ at /<folder>/
Admin for each: /<folder>/#/admin
Images for all sites are stored as images-b64/*.b64 (connector text-only); run ./restore-images.sh once after clone to recreate public/images.
