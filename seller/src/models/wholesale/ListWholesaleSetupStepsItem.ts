import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleSetupStepsItem {
  /**
   * WHOLESALE_SETUP_STEP_IDS (@crosslister/shared/wholesale).
   */
  id: ListWholesaleSetupStepsItemIdEnum;
  label: string;
  done: boolean;
  /**
   * The Hub page that completes it (W2: the trade profile replaced Setup).
   */
  tab: ListWholesaleSetupStepsItemTabEnum;
  /**
   * The exact place: the page plus the profile section (`/hub/wholesale/profile#ships-from`).
   */
  href: string;
}

export enum ListWholesaleSetupStepsItemIdEnum {
  Live = 'live',
  Visibility = 'visibility',
  Catalog = 'catalog',
  Returns = 'returns',
  Profile = 'profile',
  Payment = 'payment',
  ShipsFrom = 'ships_from'
}/**
*/
export enum ListWholesaleSetupStepsItemTabEnum {
  Invoices = 'invoices',
  Profile = 'profile',
  Buyers = 'buyers',
  Catalogs = 'catalogs'
}

export function ListWholesaleSetupStepsItemFromJSON(json: any): ListWholesaleSetupStepsItem {
  return ListWholesaleSetupStepsItemFromJSONTyped(json, false);
}

export function ListWholesaleSetupStepsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleSetupStepsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'done': json['done'],
    'tab': json['tab'],
    'href': json['href'],
  };
}

export function ListWholesaleSetupStepsItemToJSON(value?: ListWholesaleSetupStepsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'done': value.done,
    'tab': value.tab,
    'href': value.href,
  };
}

