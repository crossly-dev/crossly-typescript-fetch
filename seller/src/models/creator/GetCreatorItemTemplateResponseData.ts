import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorItemTemplateResponseDataBudget,
  GetCreatorItemTemplateResponseDataBudgetFromJSON,
  GetCreatorItemTemplateResponseDataBudgetFromJSONTyped,
  GetCreatorItemTemplateResponseDataBudgetToJSON,
} from './GetCreatorItemTemplateResponseDataBudget.ts';
import {
  GetCreatorItemTemplateResponseDataTemplates,
  GetCreatorItemTemplateResponseDataTemplatesFromJSON,
  GetCreatorItemTemplateResponseDataTemplatesFromJSONTyped,
  GetCreatorItemTemplateResponseDataTemplatesToJSON,
} from './GetCreatorItemTemplateResponseDataTemplates.ts';

export interface GetCreatorItemTemplateResponseData {
  templates: Array<GetCreatorItemTemplateResponseDataTemplates>;
  budget: GetCreatorItemTemplateResponseDataBudget;
}

export function GetCreatorItemTemplateResponseDataFromJSON(json: any): GetCreatorItemTemplateResponseData {
  return GetCreatorItemTemplateResponseDataFromJSONTyped(json, false);
}

export function GetCreatorItemTemplateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'templates': ((json['templates'] as Array<any>).map(GetCreatorItemTemplateResponseDataTemplatesFromJSON)),
    'budget': GetCreatorItemTemplateResponseDataBudgetFromJSON(json['budget']),
  };
}

export function GetCreatorItemTemplateResponseDataToJSON(value?: GetCreatorItemTemplateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'templates': ((value.templates as Array<any>).map(GetCreatorItemTemplateResponseDataTemplatesToJSON)),
    'budget': GetCreatorItemTemplateResponseDataBudgetToJSON(value.budget),
  };
}

