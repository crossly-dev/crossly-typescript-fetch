import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceLocalizationResponseDataLocalesId,
  WorldExperienceLocalizationResponseDataLocalesIdFromJSON,
  WorldExperienceLocalizationResponseDataLocalesIdFromJSONTyped,
  WorldExperienceLocalizationResponseDataLocalesIdToJSON,
} from './WorldExperienceLocalizationResponseDataLocalesId.ts';

/**
 * Every language with anything in it, `en` holding the source string table.
 */
export interface WorldExperienceLocalizationResponseDataLocales {
  id?: WorldExperienceLocalizationResponseDataLocalesId | null;
  hi?: WorldExperienceLocalizationResponseDataLocalesId | null;
  pl?: WorldExperienceLocalizationResponseDataLocalesId | null;
  it?: WorldExperienceLocalizationResponseDataLocalesId | null;
  en?: WorldExperienceLocalizationResponseDataLocalesId | null;
  es?: WorldExperienceLocalizationResponseDataLocalesId | null;
  fr?: WorldExperienceLocalizationResponseDataLocalesId | null;
  de?: WorldExperienceLocalizationResponseDataLocalesId | null;
  pt?: WorldExperienceLocalizationResponseDataLocalesId | null;
  nl?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ja?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ko?: WorldExperienceLocalizationResponseDataLocalesId | null;
  esMX?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ptBR?: WorldExperienceLocalizationResponseDataLocalesId | null;
  sv?: WorldExperienceLocalizationResponseDataLocalesId | null;
  tr?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ru?: WorldExperienceLocalizationResponseDataLocalesId | null;
  uk?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ar?: WorldExperienceLocalizationResponseDataLocalesId | null;
  ms?: WorldExperienceLocalizationResponseDataLocalesId | null;
  th?: WorldExperienceLocalizationResponseDataLocalesId | null;
  vi?: WorldExperienceLocalizationResponseDataLocalesId | null;
  fil?: WorldExperienceLocalizationResponseDataLocalesId | null;
  zhCN?: WorldExperienceLocalizationResponseDataLocalesId | null;
  zhTW?: WorldExperienceLocalizationResponseDataLocalesId | null;
}

export function WorldExperienceLocalizationResponseDataLocalesFromJSON(json: any): WorldExperienceLocalizationResponseDataLocales {
  return WorldExperienceLocalizationResponseDataLocalesFromJSONTyped(json, false);
}

export function WorldExperienceLocalizationResponseDataLocalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseDataLocales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['id']),
    'hi': !exists(json, 'hi') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['hi']),
    'pl': !exists(json, 'pl') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['pl']),
    'it': !exists(json, 'it') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['it']),
    'en': !exists(json, 'en') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['en']),
    'es': !exists(json, 'es') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['es']),
    'fr': !exists(json, 'fr') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['fr']),
    'de': !exists(json, 'de') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['de']),
    'pt': !exists(json, 'pt') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['pt']),
    'nl': !exists(json, 'nl') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['nl']),
    'ja': !exists(json, 'ja') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['ja']),
    'ko': !exists(json, 'ko') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['ko']),
    'esMX': !exists(json, 'es-MX') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['es-MX']),
    'ptBR': !exists(json, 'pt-BR') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['pt-BR']),
    'sv': !exists(json, 'sv') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['sv']),
    'tr': !exists(json, 'tr') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['tr']),
    'ru': !exists(json, 'ru') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['ru']),
    'uk': !exists(json, 'uk') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['uk']),
    'ar': !exists(json, 'ar') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['ar']),
    'ms': !exists(json, 'ms') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['ms']),
    'th': !exists(json, 'th') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['th']),
    'vi': !exists(json, 'vi') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['vi']),
    'fil': !exists(json, 'fil') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['fil']),
    'zhCN': !exists(json, 'zh-CN') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['zh-CN']),
    'zhTW': !exists(json, 'zh-TW') ? undefined : WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json['zh-TW']),
  };
}

export function WorldExperienceLocalizationResponseDataLocalesToJSON(value?: WorldExperienceLocalizationResponseDataLocales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.id),
    'hi': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.hi),
    'pl': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.pl),
    'it': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.it),
    'en': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.en),
    'es': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.es),
    'fr': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.fr),
    'de': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.de),
    'pt': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.pt),
    'nl': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.nl),
    'ja': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ja),
    'ko': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ko),
    'es-MX': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.esMX),
    'pt-BR': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ptBR),
    'sv': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.sv),
    'tr': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.tr),
    'ru': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ru),
    'uk': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.uk),
    'ar': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ar),
    'ms': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.ms),
    'th': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.th),
    'vi': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.vi),
    'fil': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.fil),
    'zh-CN': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.zhCN),
    'zh-TW': WorldExperienceLocalizationResponseDataLocalesIdToJSON(value.zhTW),
  };
}

