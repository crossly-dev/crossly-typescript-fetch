export enum UpdateWorldAttendantRequestLanguagesItem {
  It = 'it',
  En = 'en',
  Es = 'es',
  Fr = 'fr',
  De = 'de',
  Pt = 'pt',
  Nl = 'nl',
  Ja = 'ja',
  Ko = 'ko',
  Zh = 'zh'
}

export function UpdateWorldAttendantRequestLanguagesItemFromJSON(json: any): UpdateWorldAttendantRequestLanguagesItem {
  return UpdateWorldAttendantRequestLanguagesItemFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestLanguagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestLanguagesItem {
  return json as UpdateWorldAttendantRequestLanguagesItem;
}

export function UpdateWorldAttendantRequestLanguagesItemToJSON(value?: UpdateWorldAttendantRequestLanguagesItem | null): any {
  return value as any;
}

