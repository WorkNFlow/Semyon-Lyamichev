import { common as ruCommon } from './locales/ru/common';
import { awwwards as ruLanding } from './locales/ru/landing';
import { services as ruServices, pricing as ruPricing, faq as ruFaq } from './locales/ru/services';
import { aiPrompts as ruAiPrompts } from './locales/ru/aiPrompts';
import { coursePayment as ruCoursePayment, telegramPayment as ruTelegramPayment } from './locales/ru/payments';

import { common as enCommon } from './locales/en/common';
import { awwwards as enLanding } from './locales/en/landing';
import { services as enServices, pricing as enPricing, faq as enFaq } from './locales/en/services';
import { aiPrompts as enAiPrompts } from './locales/en/aiPrompts';
import { coursePayment as enCoursePayment, telegramPayment as enTelegramPayment } from './locales/en/payments';

import type { TranslationStructure } from './types';
export type { TranslationStructure };

export const ruTranslations: TranslationStructure = {
    ...ruCommon,
    awwwards: ruLanding,
    services: ruServices,
    pricing: ruPricing,
    faq: ruFaq,
    aiPrompts: ruAiPrompts,
    coursePayment: ruCoursePayment,
    telegramPayment: ruTelegramPayment,
};

export const enTranslations: TranslationStructure = {
    ...enCommon,
    awwwards: enLanding,
    services: enServices,
    pricing: enPricing,
    faq: enFaq,
    aiPrompts: enAiPrompts,
    coursePayment: enCoursePayment,
    telegramPayment: enTelegramPayment,
};

export const translations: { ru: TranslationStructure; en: TranslationStructure } = {
    ru: ruTranslations,
    en: enTranslations,
};
