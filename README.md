# AgriScan

Upload an aerial photo of a field and AgriScan names the most likely problem in it.

A DeepLabV3+ segmentation model (ResNet-50 encoder, PyTorch) scores every pixel across 10 classes: background, weed
cluster, weed patch, double plant, drydown, end row, nutrient deficiency, planter skip, storm damage and water. The API
averages those scores over the image and returns the top issue with the probability of each class.

## How it fits together

| Part | Where | Stack |
|---|---|---|
| Website: upload page and results | `src/` | Next.js 15, React 19, Tailwind CSS 4 |
| Model API: `POST /analyze` | `backend/app.py` | FastAPI, PyTorch, segmentation-models-pytorch |
| Trained weights | `backend/weights.pth` | |

## Run it

The weights are stored with [Git LFS](https://git-lfs.com), so install it before you clone.

Start the model API:

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --port 8000
```

In `src/app/api/analyze/route.js`, change the backend address to `http://localhost:8000/analyze`. Then start the site
from the repo root:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## License

[MIT](LICENSE)
