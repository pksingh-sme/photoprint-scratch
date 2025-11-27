// Mock social media service for demonstration purposes
// In a real implementation, this would integrate with actual social media APIs

export interface FacebookLoginResponse {
  accessToken: string;
  userID: string;
}

export interface InstagramMedia {
  id: string;
  media_url: string;
  caption?: string;
  timestamp: string;
}

export interface GooglePhotosMedia {
  id: string;
  baseUrl: string;
  filename: string;
  mediaMetadata: {
    creationTime: string;
    width: string;
    height: string;
  };
}

export class FacebookLogin {
  static async login(): Promise<FacebookLoginResponse> {
    // In a real implementation, this would use the Facebook SDK
    // For now, we'll return mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          accessToken: 'mock-facebook-access-token',
          userID: 'mock-facebook-user-id'
        });
      }, 1000);
    });
  }

  static async getUserPhotos(accessToken: string): Promise<string[]> {
    // In a real implementation, this would fetch photos from Facebook
    // For now, we'll return mock photo URLs
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          'https://images.unsplash.com/photo-1494256997604-768d1f608cac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
          'https://images.unsplash.com/photo-1495465798138-718f86d1a9b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
        ]);
      }, 1000);
    });
  }
}

export class InstagramService {
  static async getMedia(accessToken: string): Promise<InstagramMedia[]> {
    // In a real implementation, this would fetch media from Instagram
    // For now, we'll return mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'mock-instagram-id-1',
            media_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
            caption: 'Beautiful car',
            timestamp: new Date().toISOString()
          },
          {
            id: 'mock-instagram-id-2',
            media_url: 'https://images.unsplash.com/photo-1519791883288-dc8bd6969a11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
            caption: 'Vintage car',
            timestamp: new Date().toISOString()
          }
        ]);
      }, 1000);
    });
  }
}

export class GooglePhotosService {
  static async getMedia(accessToken: string): Promise<GooglePhotosMedia[]> {
    // In a real implementation, this would fetch media from Google Photos
    // For now, we'll return mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'mock-google-photos-id-1',
            baseUrl: 'https://images.unsplash.com/photo-1512967211512-20d49f65330d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
            filename: 'photo1.jpg',
            mediaMetadata: {
              creationTime: new Date().toISOString(),
              width: '200',
              height: '200'
            }
          },
          {
            id: 'mock-google-photos-id-2',
            baseUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
            filename: 'photo2.jpg',
            mediaMetadata: {
              creationTime: new Date().toISOString(),
              width: '200',
              height: '200'
            }
          }
        ]);
      }, 1000);
    });
  }
}

export default {
  FacebookLogin,
  InstagramService,
  GooglePhotosService
};