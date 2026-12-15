/* Reuses each product's original pixels and tints only the material. */
const AnhMau = (() => {
  const ranges = {
    1: { reference: 32, contrast: 1.35, cutoff: 108, mask: 'M 49,165 119,76 200,24 304,24 388,68 463,164 410,230 389,230 400,464 108,464 119,230 103,230 Z', colors: [[62,95,144],[111,48,65]] },
    7: { reference: 26, contrast: 1.65, cutoff: 117, mask: 'M 60,177 99,97 97,30 283,30 280,98 319,177 319,440 59,440 Z', colors: [[233,232,226],[95,102,68]] },
    13: { reference: 51, contrast: 1.45, cutoff: 129, mask: 'M 103,10 276,10 294,130 313,477 68,477 84,130 Z', colors: [[36,48,75],[179,158,130]] },
    17: { reference: 205, contrast: 0.92, mask: [
      'M 20,289 C 26,275 45,258 64,242 C 88,217 116,185 147,156 C 171,133 196,134 211,148 C 232,146 246,134 260,122 C 271,112 286,111 294,122 C 305,140 305,156 308,172 L 281,192 163,276 113,298 C 77,308 38,305 20,292 Z',
      'M 103,332 C 118,309 147,282 169,258 C 189,236 222,197 252,176 C 270,166 288,169 303,171 C 317,166 326,161 336,153 C 349,142 362,143 370,155 C 384,173 389,204 390,226 L 392,241 C 343,272 308,284 268,314 C 225,347 155,357 113,345 C 107,343 102,337 103,332 Z'
    ].join(' '), colors: [[48,46,44],[194,169,140]] },
    21: { reference: 40, contrast: 1.0, cutoff: 176, mask: 'M 87,266 98,202 119,199 C 133,153 170,85 218,82 C 292,76 320,90 344,127 C 388,183 373,292 329,338 C 298,373 245,374 203,279 L 186,284 174,274 138,279 Z', colors: [[119,74,51],[107,47,61]] },
    23: { reference: 44, contrast: 1.3, cutoff: 140, colors: [[47,64,104],[115,113,109],[108,49,67]] },
    24: { reference: 48, contrast: 1.3, cutoff: 147, colors: [[85,95,60],[113,76,56],[185,159,127]] },
    47: { reference: 59, contrast: 1.1, cutoff: 143, colors: [[46,61,98],[114,50,66]] }
  };
  const cache = new Map();
  const pending = new Map();

  const keyFor = (id, color) => id + ':' + color;
  const cached = (id, color) => cache.get(keyFor(id, color));
  const byte = n => Math.max(0, Math.min(255, n));

  function repaint(photo, { reference, contrast, cutoff, mask, colors }, color) {
    const { naturalWidth: width, naturalHeight: height } = photo;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });

    context.fillStyle = '#fff';
    if (mask) context.fill(new Path2D(mask));
    else context.fillRect(0, 0, width, height);
    const silhouette = context.getImageData(0, 0, width, height).data;
    context.clearRect(0, 0, width, height);
    context.drawImage(photo, 0, 0);
    const frame = context.getImageData(0, 0, width, height);
    const pixels = frame.data;
    const palette = colors[color - 1];

    for (let i = 0; i < pixels.length; i += 4) {
      if (!silhouette[i + 3]) continue;
      const light = 0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2];
      // Keep the patterned highlights, backdrop and metal outside the material tint.
      const material = cutoff ? Math.min(1, Math.max(0, (cutoff - light) / 23)) : 1;
      const strength = material * silhouette[i + 3] / 255;
      const shading = (light - reference) * contrast;
      for (let channel = 0; channel < 3; channel++) {
        const tinted = byte(palette[channel] + shading);
        pixels[i + channel] += (tinted - pixels[i + channel]) * strength;
      }
    }
    context.putImageData(frame, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function prepare(id, color, original) {
    const config = ranges[id];
    if (!config?.colors[color - 1]) return Promise.resolve(original);
    const key = keyFor(id, color);
    if (cache.has(key)) return Promise.resolve(cache.get(key));
    if (!pending.has(key)) {
      const job = new Promise((resolve, reject) => {
        const photo = new Image();
        photo.onload = () => resolve(photo);
        photo.onerror = reject;
        photo.src = original;
      }).then(photo => {
        const result = repaint(photo, config, color);
        cache.set(key, result);
        return result;
      }).catch(() => original).finally(() => pending.delete(key));
      pending.set(key, job);
    }
    return pending.get(key);
  }

  function apply(image, color = Number(image.dataset.color)) {
    const { product, original } = image.dataset;
    image.dataset.color = color;
    if (!color) {
      if (image.getAttribute('src') !== original) image.src = original;
      return;
    }
    const update = url => {
      if (image.dataset.color === String(color) && image.getAttribute('src') !== url) image.src = url;
    };
    const ready = cached(product, color);
    if (ready) update(ready);
    else {
      // Wait to recolor lazy images until their original photo starts loading.
      if (image.loading === 'lazy' && !image.complete) {
        image.addEventListener('load', () => {
          if (image.dataset.color === String(color)) prepare(product, color, original).then(update);
        }, { once: true });
      } else prepare(product, color, original).then(update);
    }
  }

  return { apply, cached };
})();
