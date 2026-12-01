export enum GetWorldAttendantResponseDataAttendantLanguagesItem {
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

export function GetWorldAttendantResponseDataAttendantLanguagesItemFromJSON(json: any): GetWorldAttendantResponseDataAttendantLanguagesItem {
  return GetWorldAttendantResponseDataAttendantLanguagesItemFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantLanguagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantLanguagesItem {
  return json as GetWorldAttendantResponseDataAttendantLanguagesItem;
}

export function GetWorldAttendantResponseDataAttendantLanguagesItemToJSON(value?: GetWorldAttendantResponseDataAttendantLanguagesItem | null): any {
  return value as any;
}

