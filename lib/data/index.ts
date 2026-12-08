// data/menuData.js
import mouthImg from '../../public/images/nhsMouth.png'
import { MenuDataMap } from '../types'

export const MENU_DATA:MenuDataMap = {
  nhs: {
    viewAllLink: '/nhs-conditions',
    categories: [
      {
        id: 'nhs-pharmacy-first',
        title: 'NHS Pharmacy First',
        conditions: [
          {
            id: 'sore-throat',
            title: 'Acute Sore Throat',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/acute-sore-throat',
          },
          {
            id: 'sinusitis',
            title: 'Acute Sinusitis',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/acute-sinusitis',
          },
          {
            id: 'otitis-media',
            title: 'Acute Otitis Media',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/acute-otitis-media',
          },
        ],
      },
    ],
  },

  everyday: {
    viewAllLink: '/everyday-ailments',
    categories: [
      {
        id: 'vaccinations',
        title: 'Vaccinations',
        conditions: [
          {
            id: 'travel-vaccines',
            title: 'Travel Vaccines',
            description: 'Protect yourself before traveling abroad with recommended immunizations.',
            image:mouthImg,
            link: '/conditions/travel-vaccines',
          },
        ],
      },
      {
        id: 'bladder-health',
        title: 'Bladder & Intimate Health',
        conditions: [
          {
            id: 'uti',
            title: 'Cystitis & UTI',
            description: 'Fast relief and treatment options for urinary tract discomfort.',
            image:mouthImg,
            link: '/conditions/cystitis',
          },
        ],
      },
      {
        id: 'skin-scalp',
        title: 'Skin & Scalp Conditions',
        conditions: [
          {
            id: 'colic',
            title: 'Colic',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/colic',
          },
          {
            id: 'constipation',
            title: 'Constipation',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/constipation',
          },
          {
            id: 'diarrhoea',
            title: 'Diahhorea',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/diarrhoea',
          },
        ],
      },
      {
        id: 'pain-sleep',
        title: 'Pain, Sleep & General Wellness',
        conditions: [
          {
            id: 'migraine',
            title: 'Migraine Relief',
            description: 'Targeted treatments for severe headaches and migraine symptoms.',
            image: mouthImg,
            link: '/conditions/migraine',
          },
        ],
      },
      {
        id: 'travel-parasite',
        title: 'Travel & Parasite Prevention',
        conditions: [
          {
            id: 'malaria',
            title: 'Malaria Prevention',
            description: 'Antimalarial tablets tailored to your travel destination.',
            image: mouthImg,
            link: '/conditions/malaria',
          },
        ],
      },
    ],
  },

  lifestyle: {
    viewAllLink: '/lifestyle-treatments',
    categories: [
      {
        id: 'skin',
        title: 'Skin',
        conditions: [
          {
            id: 'acne',
            title: 'Acne',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image:mouthImg,
            link: '/conditions/acne',
          },
          {
            id: 'eczema',
            title: 'Eczema & Dermatitis',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/eczema',
          },
          {
            id: 'rosacea',
            title: 'Rosacea',
            description: 'An earache refers to pain in one or both ears and can range from a dull.',
            image: mouthImg,
            link: '/conditions/rosacea',
          },
        ],
      },
      {
        id: 'womens-health',
        title: "Women's Health",
        conditions: [
          {
            id: 'period-delay',
            title: 'Period Delay',
            description: 'Safe and effective options to delay your period for holidays or events.',
            image: mouthImg,
            link: '/conditions/period-delay',
          },
        ],
      },
      {
        id: 'mens-health',
        title: "Men's Health",
        conditions: [
          {
            id: 'hair-loss',
            title: 'Hair Loss',
            description: 'Clinically proven treatments to help slow hair thinning and regrowth.',
            image: mouthImg,
            link: '/conditions/hair-loss',
          },
        ],
      },
      {
        id: 'weight-management',
        title: 'Weight Management',
        conditions: [
          {
            id: 'weight-loss',
            title: 'Weight Loss Support',
            description: 'Medically supervised programmes for sustainable weight management.',
            image: mouthImg,
            link: '/conditions/weight-loss',
          },
        ],
      },
      {
        id: 'sexual-health',
        title: 'Sexual Health',
        conditions: [
          {
            id: 'contraception',
            title: 'Contraception',
            description: 'Discreet online consultations and delivery for daily contraception.',
            image: mouthImg,
            link: '/conditions/contraception',
          },
        ],
      },
    ],
  },
}
