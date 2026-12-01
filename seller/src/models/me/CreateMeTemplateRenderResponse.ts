import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMeTemplateRenderResponseMissingTokensItem,
  CreateMeTemplateRenderResponseMissingTokensItemFromJSON,
  CreateMeTemplateRenderResponseMissingTokensItemFromJSONTyped,
  CreateMeTemplateRenderResponseMissingTokensItemToJSON,
} from './CreateMeTemplateRenderResponseMissingTokensItem.ts';
import {
  CreateMeTemplateRenderResponseTokensUsedItem,
  CreateMeTemplateRenderResponseTokensUsedItemFromJSON,
  CreateMeTemplateRenderResponseTokensUsedItemFromJSONTyped,
  CreateMeTemplateRenderResponseTokensUsedItemToJSON,
} from './CreateMeTemplateRenderResponseTokensUsedItem.ts';

export interface CreateMeTemplateRenderResponse {
  title: string;
  description: string;
  tokensUsed: Array<CreateMeTemplateRenderResponseTokensUsedItem>;
  missingTokens: Array<CreateMeTemplateRenderResponseMissingTokensItem>;
}

export function CreateMeTemplateRenderResponseFromJSON(json: any): CreateMeTemplateRenderResponse {
  return CreateMeTemplateRenderResponseFromJSONTyped(json, false);
}

export function CreateMeTemplateRenderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': json['description'],
    'tokensUsed': ((json['tokensUsed'] as Array<any>).map(CreateMeTemplateRenderResponseTokensUsedItemFromJSON)),
    'missingTokens': ((json['missingTokens'] as Array<any>).map(CreateMeTemplateRenderResponseMissingTokensItemFromJSON)),
  };
}

export function CreateMeTemplateRenderResponseToJSON(value?: CreateMeTemplateRenderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'tokensUsed': ((value.tokensUsed as Array<any>).map(CreateMeTemplateRenderResponseTokensUsedItemToJSON)),
    'missingTokens': ((value.missingTokens as Array<any>).map(CreateMeTemplateRenderResponseMissingTokensItemToJSON)),
  };
}

