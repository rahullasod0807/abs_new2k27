import dhyanamBrochure from '../assets/brochures/dhyanam.pdf';
import courtyardBrochure from '../assets/brochures/courtyard.pdf';

export type Status = 'completed' | 'ongoing' | 'upcoming';

export interface Project {
  slug: string;
  name: string;
  status: Status;
  type: string;
  location: string;
  tagline: string;
  description: string[];
  highlights: string[];
  cover: string;
  gallery: string[];
  brochure?: string;
  flipbook?: string;
}

export const STATUS_LABEL: Record<Status, string> = {
  completed: 'Completed',
  ongoing: 'Now building',
  upcoming: 'Coming soon',
};

const LOCATION = 'Udaipur, Rajasthan';

export const PROJECTS: Project[] = [
  {
    slug: 'dhyanam-villas',
    name: 'Dhyanam Villas',
    status: 'ongoing', // change to 'upcoming' if construction hasn't started
    type: 'Premium villas',
    location: LOCATION,
    tagline: '50+ premium villas designed for peaceful, luxurious living.',
    description: [
      'Our latest project, Dhyanam Villas, brings together 50+ premium villas designed for peaceful and luxurious living.',
      'Lush green gardens and modern amenities give families the perfect blend of comfort, nature and lifestyle.',
    ],
    highlights: ['50+ premium villas', 'Lush green gardens', 'Swimming pool', 'Yoga centre', 'Clubhouse', 'Gym', 'Security'],
    cover: '13_dny66m',
    gallery: [
      '13_dny66m', '12_bkfyju', '2_jduv10', '10_ii4rji', '4_kns9cv', '8_qte5b0',
      '3_kjqbmr', '11_jfoz9w', '6_v8iy20', '7_e9f5w6', '9_xyhjwz',
    ],
    brochure: dhyanamBrochure,
    flipbook: 'https://heyzine.com/flip-book/f4cbd2707b.html',
  },
  {
    slug: 'shubhankar-one',
    name: 'Shubhankar One',
    status: 'ongoing', // change to 'upcoming' if needed
    type: 'Premium plotted development',
    location: LOCATION,
    tagline: 'Premium plots for modern, future-ready living.',
    description: [
      'Shubhankar One is a premium plotted development that reflects modern, future-ready living.',
      'It is a lifestyle community planned for long-term value and comfort, for families who want to build their own home or invest in Udaipur.',
    ],
    highlights: ['Premium residential plots', 'Planned community', 'Built for long-term value'],
    cover: '11_ohhy5h',
    gallery: [
      '11_ohhy5h', '19_upedrh', '15_cjp9i0', '10_rgf0r2', '8_ugaqts', '12_wgtkoy',
      '9_s6ooda', '18_hkshaw', '13_nyhvcf', '14_bkxr3w', '16_zs476x', '3_tctftg',
      '17_kv29na', '5_ddgwh9', '7_chq8ut', '4_iplfwj', '6_anignl',
    ],
  },
  {
    slug: 'azores',
    name: 'Azores',
    status: 'upcoming',
    type: 'Luxury development',
    location: LOCATION,
    tagline: 'A new benchmark in luxury and architectural excellence.',
    description: [
      'Azores continues our legacy of refined residential communities and is set to raise the bar for luxury in Udaipur.',
      'The project is currently in the planning phase. Contact us to be among the first to hear about it.',
    ],
    highlights: ['In planning', 'Modern architecture', 'Register your interest early'],
    cover: '13_pnceyo',
    gallery: [
      '13_pnceyo', '17_jrwmqa', '15_grjjuu', '9_origcp', '1_ff8p7t', '5_lgwlhx',
      '11_h2ytgt', '14_n9nzmk', '20_ggjhiu', '3_azeood', '8_mmwncj', '7_xmanb4',
      '12_xf8k2i', '6_axuruv', '10_jsc14d', '2_gmqex6', '24_w7ku6p', '4_bh2uw6',
      '18_dakz6c', '16_c94yvc', '23_jchpai', '22_gwanfx', '21_lwcjcc', '19_nhcyoh',
    ],
  },
  {
    slug: 'abs-courtyard',
    name: 'ABS Courtyard',
    status: 'upcoming', // change to 'completed' if it is finished
    type: 'Villas and plots',
    location: LOCATION,
    tagline: 'Opulent villas and plots in a sought-after Udaipur location.',
    description: [
      'Each carefully crafted villa and plot at ABS Courtyard promises opulence, exclusivity and an exceptional living experience.',
      'Browse the brochure for layouts and details, or talk to us to plan a visit.',
    ],
    highlights: ['Villas and plots', 'Sought-after location', 'Brochure available'],
    cover: '3_j0lxri',
    gallery: [
      '3_j0lxri', '8_zyxxh3', '2_zhucew', '1_f7fet2', '11_mu4dyq', '10_stue4v',
      '9_hslqwb', '6_cplu6g', '7_siasug', '4_ycx793', '5_w1e71l', '12_eiy5l1',
      '13_mxcv5v', '14_roeek2', '15_nifw0x', '16_n1mwko', '17_hrhqqu', '18_pzq9ur',
      '19_kvyvcj', '20_jhi3a5',
    ],
    brochure: courtyardBrochure,
    flipbook: 'https://heyzine.com/flip-book/3a871248cc.html',
  },
  {
    slug: 'sparsh-villa',
    name: 'Sparsh Villa',
    status: 'completed',
    type: 'Gated villa community',
    location: LOCATION,
    tagline: 'A completed gated villa community in Udaipur.',
    description: [
      'Shubhankar Group was the first to bring gated community and township projects with modern amenities to Udaipur.',
      'Sparsh Villa reflects that commitment to top quality, trust and complete customer satisfaction.',
    ],
    highlights: ['Gated community', 'Modern amenities', 'Completed and lived in'],
    cover: '1_qbmscg',
    gallery: [
      '1_qbmscg', '5_rnfg8h', '10_v42mlm', '2_sk6ri2', '12_qo4mwz', '13_jfrwwu',
      '4_vfrx0v', '3_zzpqws', '11_bjwrcs', '8_jgf8mc', '7_x9rkzr', '9_fs6kxv', '6_n6qlax',
    ],
  },
  {
    slug: 'tatvam-villa',
    name: 'Tatvam Villa',
    status: 'completed',
    type: 'Gated villa community',
    location: LOCATION,
    tagline: 'Modern architecture meets serene living.',
    description: [
      'At Tatvam Villa, modern architecture meets serene living.',
      'We focused on location, space and lifestyle to build a strong, peaceful and connected community where families enjoy comfort and security.',
    ],
    highlights: ['Gated community', 'Modern architecture', 'Completed and lived in'],
    cover: '1_vba7n6',
    gallery: [
      '1_vba7n6', '2_kmklwb', '3_ssjrpt', '4_j6wxmz', '5_dskeiq', '6_jyg1ya',
      '7_lynsy3', '8_k5pazx', '9_larl2l', '10_whflue', '11_fxycsb', '12_rinufi',
      '13_wenf5d', '14_xseary', '15_czgx0f', '16_yxk0uv', '17_t4qhxb', '18_kdujxr',
      '19_kmhcni', '20_zmh1wo', '21_y52snb', '22_ywxtpl', '23_whjpvo', '24_uf36vt',
      '25_jga5qh', '26_rj55wi', '27_ifst5r', '28_cf7ggu', '29_qt1b2l', '30_dfjj8i',
      '31_eodcnf', '32_ffnzy4', '33_dlo8bo', '34_l9fpt2', '35_gfzg1y', '36_mlxghq', '37_chg0gj',
    ],
  },
  {
    slug: 'sharanya-villa',
    name: 'Sharanya Villa',
    status: 'completed',
    type: 'Gated villa community',
    location: LOCATION,
    tagline: 'A peaceful home for families who value quality.',
    description: [
      'Sharanya Villa is part of our connected community approach in Udaipur.',
      'It was designed for families seeking a peaceful environment, with careful architectural planning and complete customer satisfaction.',
    ],
    highlights: ['Gated community', 'Family-focused planning', 'Completed and lived in'],
    cover: '15_z2kxlk',
    gallery: [
      '15_z2kxlk', '18_buxj03', '20_xviigx', '19_lruwzz', '14_nqvuwk', '11_bpr0zs',
      '13_rr9sqg', '7_mdspwv', '12_nvv4s0', '8_ofhaom', '10_nohke0', '9_rtd1yt',
      '6_awz1xi', '3_xh1knm', '22_cdb8e0', '23_cfv5wy', '5_j1dy5d', '1_gkjrwz',
      '4_dmevrx', '21_onznbo', '2_sjhlrp',
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const isNew = (p: Project) => p.status !== 'completed';