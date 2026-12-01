import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAttendantPersonality {
  tone: GetWorldAttendantResponseDataAttendantPersonalityToneEnum;
  verbosity: GetWorldAttendantResponseDataAttendantPersonalityVerbosityEnum;
  greeting: string;
  catchphrases: Array<string>;
}

export enum GetWorldAttendantResponseDataAttendantPersonalityToneEnum {
  Friendly = 'friendly',
  Playful = 'playful',
  Formal = 'formal',
  Expert = 'expert',
  Calm = 'calm'
}/**
*/
export enum GetWorldAttendantResponseDataAttendantPersonalityVerbosityEnum {
  Brief = 'brief',
  Normal = 'normal',
  Detailed = 'detailed'
}

export function GetWorldAttendantResponseDataAttendantPersonalityFromJSON(json: any): GetWorldAttendantResponseDataAttendantPersonality {
  return GetWorldAttendantResponseDataAttendantPersonalityFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantPersonalityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantPersonality {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tone': json['tone'],
    'verbosity': json['verbosity'],
    'greeting': json['greeting'],
    'catchphrases': json['catchphrases'],
  };
}

export function GetWorldAttendantResponseDataAttendantPersonalityToJSON(value?: GetWorldAttendantResponseDataAttendantPersonality | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tone': value.tone,
    'verbosity': value.verbosity,
    'greeting': value.greeting,
    'catchphrases': value.catchphrases,
  };
}

