import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarBasicResponseDataWornSlot {
  top: GetWorldAvatarBasicResponseDataWornSlotTopEnum;
  bottom: GetWorldAvatarBasicResponseDataWornSlotBottomEnum;
  shoes: GetWorldAvatarBasicResponseDataWornSlotShoesEnum;
  outer: GetWorldAvatarBasicResponseDataWornSlotOuterEnum;
  hat: GetWorldAvatarBasicResponseDataWornSlotHatEnum;
}

export enum GetWorldAvatarBasicResponseDataWornSlotTopEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}/**
*/
export enum GetWorldAvatarBasicResponseDataWornSlotBottomEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}/**
*/
export enum GetWorldAvatarBasicResponseDataWornSlotShoesEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}/**
*/
export enum GetWorldAvatarBasicResponseDataWornSlotOuterEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}/**
*/
export enum GetWorldAvatarBasicResponseDataWornSlotHatEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function GetWorldAvatarBasicResponseDataWornSlotFromJSON(json: any): GetWorldAvatarBasicResponseDataWornSlot {
  return GetWorldAvatarBasicResponseDataWornSlotFromJSONTyped(json, false);
}

export function GetWorldAvatarBasicResponseDataWornSlotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseDataWornSlot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'top': json['top'],
    'bottom': json['bottom'],
    'shoes': json['shoes'],
    'outer': json['outer'],
    'hat': json['hat'],
  };
}

export function GetWorldAvatarBasicResponseDataWornSlotToJSON(value?: GetWorldAvatarBasicResponseDataWornSlot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'top': value.top,
    'bottom': value.bottom,
    'shoes': value.shoes,
    'outer': value.outer,
    'hat': value.hat,
  };
}

