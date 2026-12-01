import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxResetResponseSeedOrders {
  key: string;
  platform: string;
  platformOrderId: string;
  orderId?: string | null;
}

export function CreateSandboxResetResponseSeedOrdersFromJSON(json: any): CreateSandboxResetResponseSeedOrders {
  return CreateSandboxResetResponseSeedOrdersFromJSONTyped(json, false);
}

export function CreateSandboxResetResponseSeedOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeedOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'platform': json['platform'],
    'platformOrderId': json['platformOrderId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
  };
}

export function CreateSandboxResetResponseSeedOrdersToJSON(value?: CreateSandboxResetResponseSeedOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'orderId': value.orderId,
  };
}

