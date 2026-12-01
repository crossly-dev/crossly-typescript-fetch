import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicAutoRunRequest {
  mode?: CreateMagicAutoRunRequestModeEnum;
}

export enum CreateMagicAutoRunRequestModeEnum {
  Off = 'off',
  Auto = 'auto',
  ReviewAll = 'review_all'
}

export function CreateMagicAutoRunRequestFromJSON(json: any): CreateMagicAutoRunRequest {
  return CreateMagicAutoRunRequestFromJSONTyped(json, false);
}

export function CreateMagicAutoRunRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
  };
}

export function CreateMagicAutoRunRequestToJSON(value?: CreateMagicAutoRunRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
  };
}

