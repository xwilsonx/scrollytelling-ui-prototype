import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';

export interface StoredImage {
  id: string;
  url: string; // Base64 data URL
  name: string;
  caption?: string;
}

export interface PresentationSection {
  id: string;
  title: string;
  subtitle: string;
  images: StoredImage[];
}

export interface PresentationData {
  home: { projectName: string; title: string; subtitle: string; image: StoredImage | null };
  presentations: PresentationSection[];
  ending: { title: string; subtitle: string; images: StoredImage[] };
}

const DEFAULT_DATA: PresentationData = {
  home: {
    projectName: "Global Wealth Management",
    title: "Opening up a world of opportunity.",
    subtitle: "HSBC INNOVATION",
    image: null
  },
  presentations: [],
  ending: {
    title: "A canvas for your creativity.",
    subtitle: "Ready to see your own?",
    images: []
  }
};

const STORAGE_KEY = 'scrollytelling-v3';

export function usePresentationData() {
  const [data, setData] = useState<PresentationData>(DEFAULT_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const stored = await get<PresentationData>(STORAGE_KEY);
      if (stored) {
        setData(stored);
      } else {
        // First run initialization
        await set(STORAGE_KEY, DEFAULT_DATA);
      }
    } catch (err) {
      console.error('Failed to load DB', err);
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = async (newData: PresentationData) => {
    setData(newData);
    await set(STORAGE_KEY, newData);
  };

  const parseImage = (file: File): Promise<StoredImage> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          id: crypto.randomUUID(),
          url: e.target?.result as string,
          name: file.name
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Mutators mapped for Admin
  const updateHome = async (patch: Partial<PresentationData['home']>) => {
    const newData = { ...data, home: { ...data.home, ...patch } };
    await saveData(newData);
  };

  const setHomeImage = async (file: File) => {
    const image = await parseImage(file);
    await updateHome({ image });
  };

  const addPresentationSection = async () => {
    const newSection: PresentationSection = {
      id: crypto.randomUUID(),
      title: "New Section",
      subtitle: "Scroll to explore",
      images: []
    };
    const newData = { ...data, presentations: [...data.presentations, newSection] };
    await saveData(newData);
  };

  const updatePresentationSection = async (id: string, patch: Partial<PresentationSection>) => {
    const newData = {
      ...data,
      presentations: data.presentations.map(p => p.id === id ? { ...p, ...patch } : p)
    };
    await saveData(newData);
  };

  const removePresentationSection = async (id: string) => {
    const newData = {
      ...data,
      presentations: data.presentations.filter(p => p.id !== id)
    };
    await saveData(newData);
  };

  const addImagesToSection = async (sectionId: string, files: File[]) => {
    const newImages = await Promise.all(files.map(parseImage));
    const newData = {
      ...data,
      presentations: data.presentations.map(p => {
        if (p.id === sectionId) {
          return { ...p, images: [...p.images, ...newImages] };
        }
        return p;
      })
    };
    await saveData(newData);
  };

  const removeImageFromSection = async (sectionId: string, imageId: string) => {
    const newData = {
      ...data,
      presentations: data.presentations.map(p => {
        if (p.id === sectionId) {
          return { ...p, images: p.images.filter(img => img.id !== imageId) };
        }
        return p;
      })
    };
    await saveData(newData);
  };

  const updateImageCaptionInSection = async (sectionId: string, imageId: string, caption: string) => {
    const newData = {
      ...data,
      presentations: data.presentations.map(p => {
        if (p.id === sectionId) {
          return {
            ...p,
            images: p.images.map(img => img.id === imageId ? { ...img, caption } : img)
          };
        }
        return p;
      })
    };
    await saveData(newData);
  };

  const updateEnding = async (patch: Partial<PresentationData['ending']>) => {
    const newData = { ...data, ending: { ...data.ending, ...patch } };
    await saveData(newData);
  };

  const addImagesToEnding = async (files: File[]) => {
    const newImages = await Promise.all(files.map(parseImage));
    const newData = { ...data, ending: { ...data.ending, images: [...data.ending.images, ...newImages] } };
    await saveData(newData);
  };

  const removeImageFromEnding = async (imageId: string) => {
    const newData = { ...data, ending: { ...data.ending, images: data.ending.images.filter(img => img.id !== imageId) } };
    await saveData(newData);
  };

  const updateImageCaptionInEnding = async (imageId: string, caption: string) => {
    const newData = {
      ...data,
      ending: {
        ...data.ending,
        images: data.ending.images.map(img => img.id === imageId ? { ...img, caption } : img)
      }
    };
    await saveData(newData);
  };

  return {
    data,
    isLoading,
    updateHome,
    setHomeImage,
    addPresentationSection,
    updatePresentationSection,
    removePresentationSection,
    addImagesToSection,
    removeImageFromSection,
    updateImageCaptionInSection,
    updateEnding,
    addImagesToEnding,
    removeImageFromEnding,
    updateImageCaptionInEnding
  };
}
