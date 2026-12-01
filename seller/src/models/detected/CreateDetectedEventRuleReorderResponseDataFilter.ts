import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleReorderResponseDataFilterKindsItem,
  CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSON,
  CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataFilterKindsItemToJSON,
} from './CreateDetectedEventRuleReorderResponseDataFilterKindsItem.ts';

export interface CreateDetectedEventRuleReorderResponseDataFilter {
  kinds: Array<CreateDetectedEventRuleReorderResponseDataFilterKindsItem>;
  platforms?: Array<string> | null;
  accounts?: Array<string> | null;
  apps?: Array<string> | null;
  tags?: Array<string> | null;
  itemIds?: Array<string> | null;
  /**
   * The stores this rule applies in (storefront ids); unset = every store of the account. "Copy to other stores…"
   * writes a copy limited to each target store (api-sale detected-events/copy-rule.ts).
   */
  storefronts?: Array<string> | null;
}

export function CreateDetectedEventRuleReorderResponseDataFilterFromJSON(json: any): CreateDetectedEventRuleReorderResponseDataFilter {
  return CreateDetectedEventRuleReorderResponseDataFilterFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseDataFilterFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponseDataFilter {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kinds': ((json['kinds'] as Array<any>).map(CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSON)),
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'accounts': !exists(json, 'accounts') ? undefined : json['accounts'],
    'apps': !exists(json, 'apps') ? undefined : json['apps'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
    'storefronts': !exists(json, 'storefronts') ? undefined : json['storefronts'],
  };
}

export function CreateDetectedEventRuleReorderResponseDataFilterToJSON(value?: CreateDetectedEventRuleReorderResponseDataFilter | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kinds': ((value.kinds as Array<any>).map(CreateDetectedEventRuleReorderResponseDataFilterKindsItemToJSON)),
    'platforms': value.platforms,
    'accounts': value.accounts,
    'apps': value.apps,
    'tags': value.tags,
    'itemIds': value.itemIds,
    'storefronts': value.storefronts,
  };
}

