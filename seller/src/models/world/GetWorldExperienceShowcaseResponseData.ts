import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceShowcaseResponseDataShowcase,
  GetWorldExperienceShowcaseResponseDataShowcaseFromJSON,
  GetWorldExperienceShowcaseResponseDataShowcaseFromJSONTyped,
  GetWorldExperienceShowcaseResponseDataShowcaseToJSON,
} from './GetWorldExperienceShowcaseResponseDataShowcase.ts';

export interface GetWorldExperienceShowcaseResponseData {
  showcase: Array<GetWorldExperienceShowcaseResponseDataShowcase>;
  candidates: Array<GetWorldExperienceShowcaseResponseDataShowcase>;
}

export function GetWorldExperienceShowcaseResponseDataFromJSON(json: any): GetWorldExperienceShowcaseResponseData {
  return GetWorldExperienceShowcaseResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceShowcaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showcase': ((json['showcase'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
    'candidates': ((json['candidates'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
  };
}

export function GetWorldExperienceShowcaseResponseDataToJSON(value?: GetWorldExperienceShowcaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showcase': ((value.showcase as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
    'candidates': ((value.candidates as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
  };
}

