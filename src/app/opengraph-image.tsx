import {
  createSocialImage,
  socialImageSize,
} from "./components/social-image";

export const alt = "Priyabrata Sahu, cinematographer and visual storyteller";
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
