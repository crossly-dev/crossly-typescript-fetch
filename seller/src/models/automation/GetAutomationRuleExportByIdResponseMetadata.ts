import { exists, mapValues } from '../../runtime.ts';
/**
 * Community-library metadata. Server ignores; UI may render.
 */
export interface GetAutomationRuleExportByIdResponseMetadata {
  author?: string | null;
  sourceUrl?: string | null;
  tags?: Array<string> | null;
}

export function GetAutomationRuleExportByIdResponseMetadataFromJSON(json: any): GetAutomationRuleExportByIdResponseMetadata {
  return GetAutomationRuleExportByIdResponseMetadataFromJSONTyped(json, false);
}

export function GetAutomationRuleExportByIdResponseMetadataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponseMetadata {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'author': !exists(json, 'author') ? undefined : json['author'],
    'sourceUrl': !exists(json, 'sourceUrl') ? undefined : json['sourceUrl'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
  };
}

export function GetAutomationRuleExportByIdResponseMetadataToJSON(value?: GetAutomationRuleExportByIdResponseMetadata | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'author': value.author,
    'sourceUrl': value.sourceUrl,
    'tags': value.tags,
  };
}

