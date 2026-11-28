export class UploadImageDto {
  /**
   * Base64 encoded image string.
   * Supports Data URI scheme (e.g. "data:image/png;base64,iVBORw0KGgo...")
   * as well as raw base64 string.
   */
  base64: string;

  /**
   * Optional custom filename (e.g. "project-thumb.png").
   * Automatically sanitized and appended with timestamp & random token to prevent collision.
   */
  fileName?: string;

  /**
   * Optional destination subfolder within uploads (e.g. "projects", "skills", "hero").
   */
  folder?: string;
}

export interface UploadImageResult {
  success: boolean;
  fileName: string;
  originalName?: string;
  mimeType: string;
  extension: string;
  size: number;
  url: string;
  backendUrl: string;
}

