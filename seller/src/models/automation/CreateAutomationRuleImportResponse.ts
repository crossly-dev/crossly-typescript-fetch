import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomationRuleImportResponseErrors,
  CreateAutomationRuleImportResponseErrorsFromJSON,
  CreateAutomationRuleImportResponseErrorsFromJSONTyped,
  CreateAutomationRuleImportResponseErrorsToJSON,
} from './CreateAutomationRuleImportResponseErrors.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface CreateAutomationRuleImportResponse {
  created: Array<ListIntegrationQuickbookTaxCodesItem>;
  errors: Array<CreateAutomationRuleImportResponseErrors>;
}

export function CreateAutomationRuleImportResponseFromJSON(json: any): CreateAutomationRuleImportResponse {
  return CreateAutomationRuleImportResponseFromJSONTyped(json, false);
}

export function CreateAutomationRuleImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'created': ((json['created'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
    'errors': ((json['errors'] as Array<any>).map(CreateAutomationRuleImportResponseErrorsFromJSON)),
  };
}

export function CreateAutomationRuleImportResponseToJSON(value?: CreateAutomationRuleImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'created': ((value.created as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
    'errors': ((value.errors as Array<any>).map(CreateAutomationRuleImportResponseErrorsToJSON)),
  };
}

