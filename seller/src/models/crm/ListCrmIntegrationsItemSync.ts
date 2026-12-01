import { exists, mapValues } from '../../runtime.ts';
import {
  ListCrmIntegrationsItemSyncSourcesItem,
  ListCrmIntegrationsItemSyncSourcesItemFromJSON,
  ListCrmIntegrationsItemSyncSourcesItemFromJSONTyped,
  ListCrmIntegrationsItemSyncSourcesItemToJSON,
} from './ListCrmIntegrationsItemSyncSourcesItem.ts';

export interface ListCrmIntegrationsItemSync {
  /**
   * Which buyers flow in automatically. Empty = only manual exports (today's behaviour, the migrated default).
   */
  sources: Array<ListCrmIntegrationsItemSyncSourcesItem>;
  /**
   * Only buyers who agreed to marketing (always true for Mailchimp).
   */
  marketingConsentOnly: boolean;
  /**
   * Crossly field → CRM field. Empty = the provider's default mapping.
   */
  fieldMap: { [key: string]: any; };
}

export function ListCrmIntegrationsItemSyncFromJSON(json: any): ListCrmIntegrationsItemSync {
  return ListCrmIntegrationsItemSyncFromJSONTyped(json, false);
}

export function ListCrmIntegrationsItemSyncFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationsItemSync {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sources': ((json['sources'] as Array<any>).map(ListCrmIntegrationsItemSyncSourcesItemFromJSON)),
    'marketingConsentOnly': json['marketingConsentOnly'],
    'fieldMap': json['fieldMap'],
  };
}

export function ListCrmIntegrationsItemSyncToJSON(value?: ListCrmIntegrationsItemSync | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sources': ((value.sources as Array<any>).map(ListCrmIntegrationsItemSyncSourcesItemToJSON)),
    'marketingConsentOnly': value.marketingConsentOnly,
    'fieldMap': value.fieldMap,
  };
}

