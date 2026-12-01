import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationRuleExportByIdResponseCondition,
  GetAutomationRuleExportByIdResponseConditionFromJSON,
  GetAutomationRuleExportByIdResponseConditionFromJSONTyped,
  GetAutomationRuleExportByIdResponseConditionToJSON,
} from './GetAutomationRuleExportByIdResponseCondition.ts';
import {
  GetAutomationRuleExportByIdResponseMetadata,
  GetAutomationRuleExportByIdResponseMetadataFromJSON,
  GetAutomationRuleExportByIdResponseMetadataFromJSONTyped,
  GetAutomationRuleExportByIdResponseMetadataToJSON,
} from './GetAutomationRuleExportByIdResponseMetadata.ts';
import {
  GetAutomationRuleExportByIdResponseTrigger,
  GetAutomationRuleExportByIdResponseTriggerFromJSON,
  GetAutomationRuleExportByIdResponseTriggerFromJSONTyped,
  GetAutomationRuleExportByIdResponseTriggerToJSON,
} from './GetAutomationRuleExportByIdResponseTrigger.ts';

export interface GetAutomationRuleExportByIdResponse {
  schemaVersion: number;
  name: string;
  trigger: GetAutomationRuleExportByIdResponseTrigger;
  action: GetAutomationRuleExportByIdResponseTrigger;
  /**
   * Optional reference to the public schema URL — purely cosmetic.
   */
  $schema?: string | null;
  description?: string | null;
  condition?: GetAutomationRuleExportByIdResponseCondition | null;
  platforms?: Array<string> | null;
  metadata?: GetAutomationRuleExportByIdResponseMetadata | null;
}

export function GetAutomationRuleExportByIdResponseFromJSON(json: any): GetAutomationRuleExportByIdResponse {
  return GetAutomationRuleExportByIdResponseFromJSONTyped(json, false);
}

export function GetAutomationRuleExportByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'schemaVersion': json['schemaVersion'],
    'name': json['name'],
    'trigger': GetAutomationRuleExportByIdResponseTriggerFromJSON(json['trigger']),
    'action': GetAutomationRuleExportByIdResponseTriggerFromJSON(json['action']),
    '$schema': !exists(json, '$schema') ? undefined : json['$schema'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'condition': !exists(json, 'condition') ? undefined : GetAutomationRuleExportByIdResponseConditionFromJSON(json['condition']),
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'metadata': !exists(json, 'metadata') ? undefined : GetAutomationRuleExportByIdResponseMetadataFromJSON(json['metadata']),
  };
}

export function GetAutomationRuleExportByIdResponseToJSON(value?: GetAutomationRuleExportByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'schemaVersion': value.schemaVersion,
    'name': value.name,
    'trigger': GetAutomationRuleExportByIdResponseTriggerToJSON(value.trigger),
    'action': GetAutomationRuleExportByIdResponseTriggerToJSON(value.action),
    '$schema': value.$schema,
    'description': value.description,
    'condition': GetAutomationRuleExportByIdResponseConditionToJSON(value.condition),
    'platforms': value.platforms,
    'metadata': GetAutomationRuleExportByIdResponseMetadataToJSON(value.metadata),
  };
}

