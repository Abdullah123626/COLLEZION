import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { isIOS } from '../utils/Utils';

const BASE_URL = 'https://collezione-backend.vercel.app/api/';

const  API_ENDPOINTS = {
  LOGIN: 'login',
  REGISTER: 'create-user',
  GET_USER: 'get-user',
  DISCOVER_ARTWORK: 'artwork',
  RATING: 'rating',
  ADD_REVIEW: 'review',
  DELETE_REVIEW: 'review',
  GET_REVIEWS_ARTWORK: 'review',
  LIKE: 'like',
  ART_STATS: 'artwork/stats',
  LIKE_STATUS: 'like/status',
  SAVED_ARTWORK: 'saved-artwork',
  GET_SINGLE_PERONSAL_ART: 'personal-artwork',
  GET_SINGLE_API_ART: 'artwork',
  ALL_REVIEWS: 'review',
  TRENDING: 'trending',
  UPLOAD_IMAGE: 'upload/image',
  DELETE_IMAGE: 'upload/image',
  COMMUNITY_ARTWORK: 'saved-artwork/community',
  LOGOUT: 'logout',
  MUSEUM: 'museum',
  UPDATE_USER: 'update-user',
  VISIT_MUSEUM: 'visit',
  FOLLOW: 'follow',
  UNFOLLOW: 'unfollow',
  FOLLOW_LIST: 'follow/list',
  CREATE_LIST: 'list',
  ACTIVITY_FEED: 'activity-feed',
  ALL_LISTS: 'list/all',
  ALL_USERS: 'get-all-users',
  CREATE_NOTIFICATION:'notifications'
};

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getCommunityArtwork = async (page: number = 1, limit: number = 20) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.COMMUNITY_ARTWORK}?page=${page}&limit=${limit}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch community artwork.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const uploadImage = async (imagePath: string, token?: string) => {
  try {
    const fileUri = isIOS()
      ? imagePath.replace('file://', '')
      : imagePath;

    const fileName = imagePath.split('/').pop() || 'profile.jpg';

    const formData = new FormData();
    formData.append('image', {
      uri: fileUri,
      name: fileName,
      type: 'image/jpeg',
    });

    formData.append('folder', 'artworks'); // optional field, supported by your backend

    const response = await api.post(
      `${BASE_URL}${API_ENDPOINTS.UPLOAD_IMAGE}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`, // 👈 add this if backend requires token
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Image upload error:', error);
    throw error;
  }
};


// Delete image
export const deleteImage = async (publicId: string, token: string) => {
  try {
    const response = await api.delete(API_ENDPOINTS.DELETE_IMAGE, {
      data: { publicId },
      headers: { Authorization: `Bearer ${token}` }
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Delete failed';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    }
    return { success: false, error: errorMessage };
  }
};

export const createAccount = async (data: any) => {
  try {
    const response = await api.post(API_ENDPOINTS.REGISTER, data);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};

export const login = async (data: { email: string; password: string }) => {
  try {
    const response = await api.post(API_ENDPOINTS.LOGIN, data);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const getUserDetails = async (token: string) => {
  try {
    const response = await api.get(API_ENDPOINTS.GET_USER, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access. Please login again.';
    }

    return { success: false, error: errorMessage };
  }
};

export const getAllUsers = async (token: string) => {
  try {
    const response = await api.get(API_ENDPOINTS.ALL_USERS, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access. Please login again.';
    }

    return { success: false, error: errorMessage };
  }
};

export const getUserDetailsById = async (userId: string) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.GET_USER}/${userId}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access. Please login again.';
    }

    return { success: false, error: errorMessage };
  }
};



// // Apis/Apis.js or Apis/Apis.ts


// export const getDiscover = async (page = 1, query = '') => {
//   try {
//     const token = await AsyncStorage.getItem('token');
//     const response = await axios.get(`${BASE_URL}/discover?page=${page}&q=${query}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return { success: true, data: response.data };
//   } catch (error) {
//     console.log('getDiscoverI Error:', error.response?.data || error.message);
//     return { success: false, error: error.response?.data?.message || error.message };
//   }
// };



export const submitArtworkRating = async (
  data: { artwork_id: number; rating: number },
  token: string
) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.RATING,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Artwork Rating Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};


export const submitArtworkReview = async (
  data: { artwork_id: number; text: string },
  token: string
) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.ADD_REVIEW,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Artwork Review Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};


export const deleteArtworkReview = async (
  data: { id: string }, // Only the review document id is needed
  token: string
) => {
  try {
    const response = await api.delete(
      API_ENDPOINTS.DELETE_REVIEW, // e.g., '/api/review'
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data, // Axios allows sending body data with DELETE if you use the 'data' property
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Artwork Review Delete Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.msg || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};


export const like_Unlike_ArtworkReview = async (
  data: { artwork_id: number }, // Only the review document id is needed
  token: string
) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.LIKE,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Artwork Review Like/Unlike Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || error.response?.data?.msg || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};

export const getArtStats = async (artwork_id: number) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.ART_STATS}/${artwork_id}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch artwork statistics. Please try again later.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    }
    return { success: false, error: errorMessage };
  }
};

export const checkArtworkLiked = async (artwork_id: number, token: string) => {
  try {
    if (!token) {
      return { success: false, liked: false, error: 'No token provided' };
    }
    if (!artwork_id) {
      return { success: false, liked: false, error: 'artwork_id is required' };
    }
    const response = await api.get(`${API_ENDPOINTS.LIKE_STATUS}/${artwork_id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // The backend should return { liked: true/false }
    if (
      typeof response.data.liked === 'boolean'
    ) {
      return { success: true, liked: response.data.liked };
    } else {
      // Defensive: backend did not return expected shape
      return { success: false, liked: false, error: 'Unexpected response from server.' };
    }
  } catch (error: any) {
    let errorMessage = 'Failed to check like status. Please try again later.';
    let liked = false;

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized. Please login again.';
    } else if (error.response?.status === 404) {
      errorMessage = 'User not found.';
    } else if (error.response?.status === 400) {
      errorMessage = 'artwork_id is required.';
    } else if (error.response?.status === 500) {
      errorMessage = 'Server error. Please try again later.';
    }

    // If backend returns liked: false in error response, use it
    if (error.response?.data?.liked === false) {
      liked = false;
    }

    return { success: false, liked, error: errorMessage };
  }
};

export const getArtworkReviews = async (artwork_id: number) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.GET_REVIEWS_ARTWORK}/${artwork_id}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Get Artwork Reviews Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 422) {
      errorMessage = error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : error.response?.data?.message || 'Validation failed';
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized access.';
    }

    return { success: false, error: errorMessage };
  }
};

export const savedArtwork = async (
  data: {
    artwork_id: string;
    title: string;
    artist: string;
    date: string;
    image: string;
    personal?: boolean;
  },
  token: string
) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.SAVED_ARTWORK,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    // console.log('Save Artwork Error:', {
    //   message: error.message,
    //   response: error.response?.data,
    //   status: error.response?.status,
    //   fullError: error,
    // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.status === 409) {
      // 409 Conflict: Already saved
      // Try to get a specific message from backend, fallback to default
      errorMessage = error.response?.data?.msg || 'Artwork already saved.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.status === 401) {
      errorMessage = 'Unauthorized. Please login again.';
    } else if (error.response?.status === 404) {
      errorMessage = 'Artwork not found.';
    } else if (error.response?.status === 400) {
      errorMessage = 'artwork_id is required.';
    } else if (error.response?.status === 500) {
      errorMessage = 'Server error. Please try again later.';
    }

    return { success: false, error: errorMessage };
  }
};

export const getUserSavedArtwork = async (userId: string, page: number = 1) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.SAVED_ARTWORK}?userId=${userId}&page=${page}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch user artwork.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    return { success: false, error: errorMessage };
  }
};

export const getSinglePersonalArtwork = async (artwork_id: number) => {
  try {
    const response = await api.get(`${BASE_URL}personal-artwork/${artwork_id}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch personal artwork.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};


export const getSingleArtwork = async (artwork_id: string) => {
  try {
    const response = await api.get(`${BASE_URL}${API_ENDPOINTS.GET_SINGLE_API_ART}/${artwork_id}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch artwork from API.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const getAllReviews = async (pageNumber: number) => {
  try {
    const response = await api.get(API_ENDPOINTS.ALL_REVIEWS, {
      params: { page: pageNumber },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    return { success: false, error: errorMessage };
  }
};


export const getTrendingArt = async (pageNumber: number, limit: number = 20) => {
  try {
    const response = await api.get(API_ENDPOINTS.TRENDING, {
      params: { page: pageNumber, limit },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
      // console.log('Get Trending Art Error:', {
      //   message: error.message,
      //   response: error.response?.data,
      //   status: error.response?.status,
      //   fullError: error,
      // });

    let errorMessage = 'Something went wrong. Please try again.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    return { success: false, error: errorMessage };
  }
};

export const logout = async (token: string) => {
  try {
    const response = await api.post(API_ENDPOINTS.LOGOUT, null, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.msg || 'Failed to logout' };
  }
};

export const getAllMuseums = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.MUSEUM);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch museums.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

// Check-in to a museum (increments visitor count)
export const checkInMuseum = async (museumId: string, token?: string) => {
  try {
    const response = await api.post(`${API_ENDPOINTS.MUSEUM}/${museumId}/checkin`, null, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to check in to museum.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const updateUser = async (data: any, token: string) => {
  try {
    const response = await api.put(API_ENDPOINTS.UPDATE_USER, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to update user.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

export const visitMuseum = async (data: any, token: string) => {
  try {
    const response = await api.post(`${API_ENDPOINTS.VISIT_MUSEUM}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to visit museum.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

export const followUser = async (userIdToFollow: string, token: string) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.FOLLOW,
      { userIdToFollow }, // request body
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
        // No need for 'method' or 'Content-Type' here,
        // axios handles them for api.post
      }
    );

    // If the request is successful (2xx status), we'll get here.
    console.log(response.data.msg); // "User followed successfully"
    return { success: true, message: response.data.msg };

  } catch (error: any) {
    // If the request fails (non-2xx status), we'll get here.
    let errorMessage = 'Failed to follow user.';

    if (error.response) {
      // The server responded with an error.
      // My backend uses the 'msg' field for error details.
      errorMessage = error.response.data?.msg || 'An unknown server error occurred.';
    } else if (error.request) {
      // The request was made, but no response was received.
      errorMessage = 'Unable to connect to the server. Please check your network connection.';
    } else {
      // Something else went wrong.
      errorMessage = error.message;
    }

    console.error(errorMessage);
    return { success: false, error: errorMessage };
  }
};

export const unfollowUser = async (userIdToUnfollow: string, token: string) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.UNFOLLOW,
      { userIdToUnfollow }, // request body
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    console.log(response.data.msg); // "User unfollowed successfully"
    return { success: true, message: response.data.msg };

  } catch (error: any) {
    let errorMessage = 'Failed to unfollow user.';
    if (error.response) {
      errorMessage = error.response.data?.msg || 'An unknown server error occurred.';
    } else if (error.request) {
      errorMessage = 'Unable to connect to the server. Please check your network connection.';
    } else {
      errorMessage = error.message;
    }

    console.error(errorMessage);
    return { success: false, error: errorMessage };
  }
};

export const fetchFollowList = async (
  userId: string,
  followers: boolean,
  page: number = 1,
  limit: number = 20
) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.FOLLOW_LIST}`, {
      params: {
        userId,
        followers: followers.toString(),
        page,
        limit
      }
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to fetch follow list.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const createList = async (data: any, token: string) => {
  try {
    const response = await api.post(API_ENDPOINTS.CREATE_LIST, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to create list.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

export const getLists = async (userId: string, page: number) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.CREATE_LIST}/${userId}/${page}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to get lists.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const deleteList = async (listId: string, token: string) => {
  try {
    const response = await api.delete(`${API_ENDPOINTS.CREATE_LIST}/${listId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to delete list.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}


export const updateList = async (listId: string, data: any, token: string) => {
  try {
    const response = await api.put(`${API_ENDPOINTS.CREATE_LIST}/${listId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to delete list.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

export const getList = async (listId: string) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.CREATE_LIST}/detail/${listId}`);
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to get list.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}
export const likeList = async (listId: string, token: string) => {
  try {
    const response = await api.post(
      `${API_ENDPOINTS.CREATE_LIST}/${listId}/like`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to like list.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};


export const fetchUserMuseumVisits = async (userId: string) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.VISIT_MUSEUM}/user/${userId}`);
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.msg || 'Failed to fetch museum visits');
  }
};

export const fetchActivityFeed = async (token: string, page = 1, limit = 20) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.ACTIVITY_FEED}`, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: {
        page,
        limit
      }
    });
    return response.data;
  } catch (error: any) {
    let errorMessage = 'Failed to fetch activity feed.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const getAllLists = async (pageNumber: number, limit: number = 20) => {
  try {
    // Correct endpoint: /list/all/:pageNumber?limit=...
    const response = await api.get(`list/all/${pageNumber}`, {
      params: { limit },
    });
    console.log('response', response)
    return { success: true, data: response.data };
  } catch (error: any) {

    let errorMessage = 'Failed to get all lists.';

    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    return { success: false, error: errorMessage };
  }
};

export const createNotification = async (data: any, token: string) => {
  try {
    const response = await api.post(API_ENDPOINTS.CREATE_NOTIFICATION, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to create notification.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
}

export const updateArtwork = async (
  id: string, // document _id
  data: {
    title?: string;
    artist?: string;
    date?: string;
    image?: string;
    personal?: boolean;
    publicId?: string;
    museum?: string;
  },
  token: string
) => {
  try {
    const response = await api.put(
      `${API_ENDPOINTS.SAVED_ARTWORK}/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to update artwork.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};

export const deleteArtwork = async (id: string, token: string) => {
  try {
    const response = await api.delete(
      `${API_ENDPOINTS.SAVED_ARTWORK}/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    let errorMessage = 'Failed to delete artwork.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    }
    return { success: false, error: errorMessage };
  }
};



// /Apis/Apis.ts

// Mock uploadImage function – You can replace it with actual upload logic
// export const uploadImage = async (uri: string) => {
//   // Simulate successful upload
//   return {
//     url: 'https://dummyimage.com/600x400/000/fff&text=Profile+Image',
//   };
// };

// Actual signup API call
export const createAccountI = async (data: {
  name: string;
  email: string;
  password: string;
  profileImage: string;
}) => {
  try {
    const res = await axios.post('https://collezione-backend.vercel.app/api/create-user', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    console.log('Signup API Success:', res.data);
    return { success: true };
  } catch (error: any) {
    console.log('Signup API Error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Signup failed',
    };
  }
};


export const loginApi = async (data: {
  email: string;
  password: string;
}) => {
  try {
    const res = await axios.post('https://collezione-backend.vercel.app/api/login', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('Login Success:', res.data);

    return {
      success: true,
      data: res.data, 
    };
  } catch (error: any) {
    console.log('Login API Error:', error?.response?.data || error.message);

    return {
      success: false,
      error: error?.response?.data?.message || 'Login failed',
    };
  }
};







// import jwtDecode from 'jwt-decode';

// export const getDiscoverI = async () => {
//   try {
//     const token = await AsyncStorage.getItem('token');

//     if (!token) {
//       return { success: false, error: 'User not authenticated. Please log in again.' };
//     }

//     const decoded: any = jwtDecode(token);

//     // Assuming the token contains an image URL as `image` or `profileImage`
//     const imageUrl = decoded.image || decoded.profileImage;

//     if (!imageUrl) {
//       return { success: false, error: 'No image found in token.' };
//     }

//     return { success: true, data: [imageUrl] }; // Return as array for FlatList
//   } catch (error: any) {
//     return {
//       success: false,
//       error: 'Failed to decode token or fetch image.',
//     };
//   }
// };



// export const getDiscoverI = async (pageNumber: number, museum: string) => {
//   try {
//     const params: any = { page: pageNumber };
//     params.museum = museum;
//     const response = await api.get(API_ENDPOINTS.DISCOVER_ARTWORK, {
//       params,
//     });
//     return { success: true, data: response.data };
//   } catch (error: any) {
//     let errorMessage = 'Something went wrong. Please try again.';

//     if (error.message === 'Network Error') {
//       errorMessage = 'Unable to connect to server. Please check your internet connection.';
//     } else if (error.response?.data?.message) {
//       errorMessage = error.response.data.message;
//     }

//     return { success: false, error: errorMessage };
//   }
// };





// src/Apis/Apis.ts
// src/Apis/Apis.ts
// Apis/Apis.ts

const API_URL = 'https://collezione-backend.vercel.app/api/artwork';

export const getDiscoverj = async (pageNumber: number, museum: string) => {
  try {
    const token = await AsyncStorage.getItem('token');

    if (!token || token === 'null') {
      return { success: false, error: 'Unauthorized: Token not found' };
    }

    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `${token}`,
        'Content-Type': 'application/json',
      },
      params: {
        pageNumber,
        museum,
      },
    });

    return { success: true, data: response.data };
  } catch (error: any) {
    console.log('🔥 getDiscover error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Something went wrong.',
    };
  }
};







export const updateUserProfile = async (data, token) => {
  try {
    const response = await axios.put(`${BASE_URL}/update-user`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw error?.response?.data || { message: 'Something went wrong' };
  }
};






export const getAllListsj = async (pageNumber: number, limit: number) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await axios.get(API_URL, {
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
      params: {
        pageNumber,
        limit,
      },
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.log('🔥 List API error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Something went wrong.',
    };
  }
};



// Apis/Apis.ts

// Apis/Apis.ts

// Apis/Apis.ts


export const getAllListst = async (pageNumber: number, limit: number) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await axios.get(`${BASE_URL}/social-list`, {
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
      params: {
        pageNumber,
        limit,
      },
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.log('🔥 Social List API Error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Something went wrong.',
    };
  }
};







export const getArtworkById = async (id: number, token: string) => {
  try {
    const res = await axios.get(
      `https://collezione-backend.vercel.app/api/artwork/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, data: res.data };
  } catch (error: any) {
    return {
      success: false,
      message: error?.response?.data?.message || 'API error',
    };
  }
};









// Apis/Apis.ts


// Apis/Apis.ts



// Apis/Apis.ts

// ✅ Apis/Apis.ts or wherever your API functions are defined

// File: Apis/Apis.ts











































export const getAllListstJ = async (page = 1, limit = 20, token: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/get-all-lists`, {
      params: { page, limit },
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Add Bearer here
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('API error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Request failed',
    };
  }
};








export const getUserSavedArtworkj = async (userId: string, page: number) => {
  try {
    const response = await axios.post(
      'https://collezione-backend.vercel.app/api/get-user-saved-artwork',
      {
        userId,
        pageNumber: page,
      }
    );
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    return { success: false, error: error.message };
  }
};






// Apis/Apis.ts



export const getAllListstk = async (page: number = 1, limit: number = 20, token: string) => {
  try {
    if (!token) {
      throw new Error('Unauthorized: Token not found');
    }

    const response = await axios.get(`${BASE_URL}/list/all/${page}`, {
      params: { limit },
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return {
      success: true,
      data: response.data, // Expecting { lists: [...] } or an array of lists
    };
  } catch (error: any) {
    console.error('🔥 getAllListstJ API Error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || error.message || 'Failed to fetch lists',
    };
  }
};















// Get all social lists
export const getAllListsk = async (page: number = 1, limit: number = 20): Promise<ApiResponse<any>> => {
  try {
    const token = await AsyncStorage.getItem('token');
    if (!token || token === 'null') {
      return { success: false, error: 'Unauthorized: Token not found' };
    }

    const response = await api.get(`${API_ENDPOINTS.ALL_LISTS}/${page}`, {
      params: { limit },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.error('🔥 getAllLists API Error:', error?.response?.data || error.message);
    let errorMessage = 'Failed to fetch lists.';
    if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data?.msg) {
      errorMessage = error.response.data.msg;
    }
    return {
      success: false,
      error: errorMessage,
    };
  }
};