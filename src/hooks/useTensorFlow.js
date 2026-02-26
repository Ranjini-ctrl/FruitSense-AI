import { useState, useCallback, useRef } from 'react';
import { getFruitFromLabel } from '../data/fruits';

let modelInstance = null;

export function useTensorFlow() {
  const [modelLoaded, setModelLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const loadingModel = useRef(false);

  const loadModel = useCallback(async () => {
    if (modelInstance || loadingModel.current) return;
    loadingModel.current = true;
    try {
      // Dynamically import TF.js and MobileNet
      const tf = await import('@tensorflow/tfjs');
      const mobilenet = await import('@tensorflow-models/mobilenet');
      await tf.ready();
      modelInstance = await mobilenet.load({ version: 2, alpha: 1.0 });
      setModelLoaded(true);
    } catch (err) {
      setError('Failed to load AI model: ' + err.message);
    } finally {
      loadingModel.current = false;
    }
  }, []);

  const predict = useCallback(async (imageElement) => {
    setLoading(true);
    setError(null);
    try {
      if (!modelInstance) {
        await loadModel();
      }
      if (!modelInstance) throw new Error('Model not available');

      const predictions = await modelInstance.classify(imageElement, 5);

      // Find best fruit prediction
      let bestFruit = null;
      let bestConfidence = 0;
      let bestLabel = '';

      for (const pred of predictions) {
        const fruit = getFruitFromLabel(pred.className);
        if (fruit && pred.probability > bestConfidence) {
          bestFruit = fruit;
          bestConfidence = pred.probability;
          bestLabel = pred.className;
        }
      }

      // If no fruit found from predictions, use first prediction with a placeholder
      if (!bestFruit && predictions.length > 0) {
        bestLabel = predictions[0].className;
        bestConfidence = predictions[0].probability;
        // Return a generic result
        return {
          fruitData: null,
          rawLabel: bestLabel,
          confidence: Math.round(bestConfidence * 100),
          allPredictions: predictions,
          isGeneric: true,
        };
      }

      return {
        fruitData: bestFruit,
        rawLabel: bestLabel,
        confidence: Math.round(bestConfidence * 100),
        allPredictions: predictions,
        isGeneric: false,
      };
    } catch (err) {
      setError('Detection failed: ' + err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadModel]);

  return { predict, loadModel, modelLoaded, loading, error };
}
