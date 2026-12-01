import { exists, mapValues } from '../../runtime.ts';
export interface CreateFieldRulePreviewResponseDataFields {
  title: string;
  description: string;
  attributes: { [key: string]: any; };
  itemSpecifics: { [key: string]: any; };
}

export function CreateFieldRulePreviewResponseDataFieldsFromJSON(json: any): CreateFieldRulePreviewResponseDataFields {
  return CreateFieldRulePreviewResponseDataFieldsFromJSONTyped(json, false);
}

export function CreateFieldRulePreviewResponseDataFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewResponseDataFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': json['description'],
    'attributes': json['attributes'],
    'itemSpecifics': json['itemSpecifics'],
  };
}

export function CreateFieldRulePreviewResponseDataFieldsToJSON(value?: CreateFieldRulePreviewResponseDataFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'attributes': value.attributes,
    'itemSpecifics': value.itemSpecifics,
  };
}

