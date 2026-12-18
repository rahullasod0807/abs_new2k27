const CLOUD = 'https://res.cloudinary.com/de8sqdaqj';

/** Optimised Cloudinary image URL: auto format, auto quality, resized to `width`. */
export const img = (id: string, width = 1600) =>
  `${CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${width}/${id}`;

export const TOUR_VIDEO = `${CLOUD}/video/upload/q_auto/f_auto/v1779081407/Shubhankar_Group_xsw8zr.mp4`;