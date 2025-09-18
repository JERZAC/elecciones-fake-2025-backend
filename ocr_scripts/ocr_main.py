import sys
import base64
import io
import easyocr
from PIL import Image
import numpy as np

# Leer imagen desde argumento base64
img_b64 = sys.argv[1]
img_bytes = base64.b64decode(img_b64)
img = Image.open(io.BytesIO(img_bytes)).convert("RGB")

# Convertir a array numpy
img_np = np.array(img)

# Inicializar EasyOCR
reader = easyocr.Reader(['es','en'], gpu=False)
results = reader.readtext(img_np)

# Formatear resultados
formatted = [f"{text} ({confidence:.2f})" for bbox, text, confidence in results]
print(formatted)
