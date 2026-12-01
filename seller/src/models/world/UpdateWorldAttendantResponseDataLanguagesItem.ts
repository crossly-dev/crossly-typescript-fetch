export enum UpdateWorldAttendantResponseDataLanguagesItem {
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

export function UpdateWorldAttendantResponseDataLanguagesItemFromJSON(json: any): UpdateWorldAttendantResponseDataLanguagesItem {
  return UpdateWorldAttendantResponseDataLanguagesItemFromJSONTyped(json, false);
}

export function UpdateWorldAttendantResponseDataLanguagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponseDataLanguagesItem {
  return json as UpdateWorldAttendantResponseDataLanguagesItem;
}

export function UpdateWorldAttendantResponseDataLanguagesItemToJSON(value?: UpdateWorldAttendantResponseDataLanguagesItem | null): any {
  return value as any;
}

