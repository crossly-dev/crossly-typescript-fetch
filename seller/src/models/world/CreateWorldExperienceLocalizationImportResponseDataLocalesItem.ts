export enum CreateWorldExperienceLocalizationImportResponseDataLocalesItem {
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

export function CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSON(json: any): CreateWorldExperienceLocalizationImportResponseDataLocalesItem {
  return CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSONTyped(json, false);
}

export function CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponseDataLocalesItem {
  return json as CreateWorldExperienceLocalizationImportResponseDataLocalesItem;
}

export function CreateWorldExperienceLocalizationImportResponseDataLocalesItemToJSON(value?: CreateWorldExperienceLocalizationImportResponseDataLocalesItem | null): any {
  return value as any;
}

