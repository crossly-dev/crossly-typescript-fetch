import { exists, mapValues } from '../../runtime.ts';
export interface CreateMeTemplateRequestDimensions {
  lengthIn?: number | null;
  widthIn?: number | null;
  heightIn?: number | null;
}

export function CreateMeTemplateRequestDimensionsFromJSON(json: any): CreateMeTemplateRequestDimensions {
  return CreateMeTemplateRequestDimensionsFromJSONTyped(json, false);
}

export function CreateMeTemplateRequestDimensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRequestDimensions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
  };
}

export function CreateMeTemplateRequestDimensionsToJSON(value?: CreateMeTemplateRequestDimensions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lengthIn': value.lengthIn,
    'widthIn': value.widthIn,
    'heightIn': value.heightIn,
  };
}

