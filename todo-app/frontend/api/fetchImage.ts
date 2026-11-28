export const fetchImage = async () => {
  try {
    const response = await fetch("/image");
    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);
    return imageUrl;
  } catch (error) {
    console.error(error);
  }
};
