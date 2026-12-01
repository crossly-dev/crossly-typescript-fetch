import { exists, mapValues } from '../../runtime.ts';
export interface WorldExperienceLocalizationResponseDataCoverage {
  locale: WorldExperienceLocalizationResponseDataCoverageLocaleEnum;
  /**
   * Translated of the total: name, description (when the game has one) and every English key.
   */
  done: number;
  total: number;
  missing: Array<string>;
}

export enum WorldExperienceLocalizationResponseDataCoverageLocaleEnum {
  Id = 'id',
  Hi = 'hi',
  Pl = 'pl',
  It = 'it',
  En = 'en',
  Es = 'es',
  Fr = 'fr',
  De = 'de',
  Pt = 'pt',
  Nl = 'nl',
  Ja = 'ja',
  Ko = 'ko',
  EsMx = 'es-MX',
  PtBr = 'pt-BR',
  Sv = 'sv',
  Tr = 'tr',
  Ru = 'ru',
  Uk = 'uk',
  Ar = 'ar',
  Ms = 'ms',
  Th = 'th',
  Vi = 'vi',
  Fil = 'fil',
  ZhCn = 'zh-CN',
  ZhTw = 'zh-TW'
}

export function WorldExperienceLocalizationResponseDataCoverageFromJSON(json: any): WorldExperienceLocalizationResponseDataCoverage {
  return WorldExperienceLocalizationResponseDataCoverageFromJSONTyped(json, false);
}

export function WorldExperienceLocalizationResponseDataCoverageFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseDataCoverage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locale': json['locale'],
    'done': json['done'],
    'total': json['total'],
    'missing': json['missing'],
  };
}

export function WorldExperienceLocalizationResponseDataCoverageToJSON(value?: WorldExperienceLocalizationResponseDataCoverage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locale': value.locale,
    'done': value.done,
    'total': value.total,
    'missing': value.missing,
  };
}

