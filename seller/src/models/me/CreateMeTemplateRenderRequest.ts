import { exists, mapValues } from '../../runtime.ts';
export interface CreateMeTemplateRenderRequest {
  context?: { [key: string]: any; };
  /**
   * 0 = the base title; 1..n index into the stashed A/B variants.
   */
  variantIndex?: number;
}

export function CreateMeTemplateRenderRequestFromJSON(json: any): CreateMeTemplateRenderRequest {
  return CreateMeTemplateRenderRequestFromJSONTyped(json, false);
}

export function CreateMeTemplateRenderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'context': !exists(json, 'context') ? undefined : json['context'],
    'variantIndex': !exists(json, 'variantIndex') ? undefined : json['variantIndex'],
  };
}

export function CreateMeTemplateRenderRequestToJSON(value?: CreateMeTemplateRenderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'context': value.context,
    'variantIndex': value.variantIndex,
  };
}

