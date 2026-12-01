import * as runtime from '../runtime.ts';
import {
  CreateInventoryCsvImportRequest,
  CreateInventoryCsvImportRequestFromJSON,
  CreateInventoryCsvImportRequestToJSON,
  CreateWorldExperienceAccessRequest,
  CreateWorldExperienceAccessRequestFromJSON,
  CreateWorldExperienceAccessRequestToJSON,
  CreateWorldExperienceAlertAckResponse,
  CreateWorldExperienceAlertAckResponseFromJSON,
  CreateWorldExperienceAlertAckResponseToJSON,
  CreateWorldExperienceAnalyticQueryRequest,
  CreateWorldExperienceAnalyticQueryRequestFromJSON,
  CreateWorldExperienceAnalyticQueryRequestToJSON,
  CreateWorldExperienceAnalyticQueryResponse,
  CreateWorldExperienceAnalyticQueryResponseFromJSON,
  CreateWorldExperienceAnalyticQueryResponseToJSON,
  CreateWorldExperienceBanRequest,
  CreateWorldExperienceBanRequestFromJSON,
  CreateWorldExperienceBanRequestToJSON,
  CreateWorldExperienceConfigRollbackRequest,
  CreateWorldExperienceConfigRollbackRequestFromJSON,
  CreateWorldExperienceConfigRollbackRequestToJSON,
  CreateWorldExperienceEventRequest,
  CreateWorldExperienceEventRequestFromJSON,
  CreateWorldExperienceEventRequestToJSON,
  CreateWorldExperienceExperimentRequest,
  CreateWorldExperienceExperimentRequestFromJSON,
  CreateWorldExperienceExperimentRequestToJSON,
  CreateWorldExperienceExperimentShipRequest,
  CreateWorldExperienceExperimentShipRequestFromJSON,
  CreateWorldExperienceExperimentShipRequestToJSON,
  CreateWorldExperienceJoinRequest,
  CreateWorldExperienceJoinRequestFromJSON,
  CreateWorldExperienceJoinRequestToJSON,
  CreateWorldExperienceJoinResponse,
  CreateWorldExperienceJoinResponseFromJSON,
  CreateWorldExperienceJoinResponseToJSON,
  CreateWorldExperienceLocalizationImportResponse,
  CreateWorldExperienceLocalizationImportResponseFromJSON,
  CreateWorldExperienceLocalizationImportResponseToJSON,
  CreateWorldExperienceModerationAppealResponse,
  CreateWorldExperienceModerationAppealResponseFromJSON,
  CreateWorldExperienceModerationAppealResponseToJSON,
  CreateWorldExperiencePlaceCheckRequest,
  CreateWorldExperiencePlaceCheckRequestFromJSON,
  CreateWorldExperiencePlaceCheckRequestToJSON,
  CreateWorldExperiencePlaceCheckResponse,
  CreateWorldExperiencePlaceCheckResponseFromJSON,
  CreateWorldExperiencePlaceCheckResponseToJSON,
  CreateWorldExperiencePlacePublishRequest,
  CreateWorldExperiencePlacePublishRequestFromJSON,
  CreateWorldExperiencePlacePublishRequestToJSON,
  CreateWorldExperiencePlaceRequest,
  CreateWorldExperiencePlaceRequestFromJSON,
  CreateWorldExperiencePlaceRequestToJSON,
  CreateWorldExperiencePlaceTestResponse,
  CreateWorldExperiencePlaceTestResponseFromJSON,
  CreateWorldExperiencePlaceTestResponseToJSON,
  CreateWorldExperiencePlaceVersionRequest,
  CreateWorldExperiencePlaceVersionRequestFromJSON,
  CreateWorldExperiencePlaceVersionRequestToJSON,
  CreateWorldExperiencePlaytesterRequest,
  CreateWorldExperiencePlaytesterRequestFromJSON,
  CreateWorldExperiencePlaytesterRequestToJSON,
  CreateWorldExperiencePlaytesterResponse,
  CreateWorldExperiencePlaytesterResponseFromJSON,
  CreateWorldExperiencePlaytesterResponseToJSON,
  CreateWorldExperiencePublishRolloutRequest,
  CreateWorldExperiencePublishRolloutRequestFromJSON,
  CreateWorldExperiencePublishRolloutRequestToJSON,
  CreateWorldExperienceRequest,
  CreateWorldExperienceRequestFromJSON,
  CreateWorldExperienceRequestToJSON,
  CreateWorldExperienceReservedServerRequest,
  CreateWorldExperienceReservedServerRequestFromJSON,
  CreateWorldExperienceReservedServerRequestToJSON,
  CreateWorldExperienceReservedServerResponse,
  CreateWorldExperienceReservedServerResponseFromJSON,
  CreateWorldExperienceReservedServerResponseToJSON,
  CreateWorldExperienceResponse,
  CreateWorldExperienceResponseFromJSON,
  CreateWorldExperienceResponseToJSON,
  CreateWorldExperienceServerShutdownRequest,
  CreateWorldExperienceServerShutdownRequestFromJSON,
  CreateWorldExperienceServerShutdownRequestToJSON,
  CreateWorldExperienceServerShutdownResponse,
  CreateWorldExperienceServerShutdownResponseFromJSON,
  CreateWorldExperienceServerShutdownResponseToJSON,
  CreateWorldExperienceTransferRequestRequest,
  CreateWorldExperienceTransferRequestRequestFromJSON,
  CreateWorldExperienceTransferRequestRequestToJSON,
  CreateWorldMatureVerifyRequest,
  CreateWorldMatureVerifyRequestFromJSON,
  CreateWorldMatureVerifyRequestToJSON,
  CreateWorldMatureVerifyResponse,
  CreateWorldMatureVerifyResponseFromJSON,
  CreateWorldMatureVerifyResponseToJSON,
  CreateWorldParentalAcceptRequest,
  CreateWorldParentalAcceptRequestFromJSON,
  CreateWorldParentalAcceptRequestToJSON,
  CreateWorldParentalChildrenPinRequest,
  CreateWorldParentalChildrenPinRequestFromJSON,
  CreateWorldParentalChildrenPinRequestToJSON,
  CreateWorldParentalChildrenPinResponse,
  CreateWorldParentalChildrenPinResponseFromJSON,
  CreateWorldParentalChildrenPinResponseToJSON,
  CreateWorldParentalChildrenUnlinkRequest,
  CreateWorldParentalChildrenUnlinkRequestFromJSON,
  CreateWorldParentalChildrenUnlinkRequestToJSON,
  CreateWorldParentalInviteResponse,
  CreateWorldParentalInviteResponseFromJSON,
  CreateWorldParentalInviteResponseToJSON,
  CreateWorldRatingComputeRequest,
  CreateWorldRatingComputeRequestFromJSON,
  CreateWorldRatingComputeRequestToJSON,
  CreateWorldRatingComputeResponse,
  CreateWorldRatingComputeResponseFromJSON,
  CreateWorldRatingComputeResponseToJSON,
  CreateWorldReportResponse,
  CreateWorldReportResponseFromJSON,
  CreateWorldReportResponseToJSON,
  DeleteDaoProposalResponse,
  DeleteDaoProposalResponseFromJSON,
  DeleteDaoProposalResponseToJSON,
  DeleteDiscordResponse,
  DeleteDiscordResponseFromJSON,
  DeleteDiscordResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  DeleteWorldExperienceBanResponse,
  DeleteWorldExperienceBanResponseFromJSON,
  DeleteWorldExperienceBanResponseToJSON,
  DeleteWorldExperienceRequest,
  DeleteWorldExperienceRequestFromJSON,
  DeleteWorldExperienceRequestToJSON,
  DeleteWorldExperienceResponse,
  DeleteWorldExperienceResponseFromJSON,
  DeleteWorldExperienceResponseToJSON,
  GetWorldChartResponse,
  GetWorldChartResponseFromJSON,
  GetWorldChartResponseToJSON,
  GetWorldDiscoverRowResponse,
  GetWorldDiscoverRowResponseFromJSON,
  GetWorldDiscoverRowResponseToJSON,
  GetWorldExperienceAccessLimitResponse,
  GetWorldExperienceAccessLimitResponseFromJSON,
  GetWorldExperienceAccessLimitResponseToJSON,
  GetWorldExperienceAlertSettingResponse,
  GetWorldExperienceAlertSettingResponseFromJSON,
  GetWorldExperienceAlertSettingResponseToJSON,
  GetWorldExperienceAnalyticResponse,
  GetWorldExperienceAnalyticResponseFromJSON,
  GetWorldExperienceAnalyticResponseToJSON,
  GetWorldExperienceBanResponse,
  GetWorldExperienceBanResponseFromJSON,
  GetWorldExperienceBanResponseToJSON,
  GetWorldExperienceChatSettingResponse,
  GetWorldExperienceChatSettingResponseFromJSON,
  GetWorldExperienceChatSettingResponseToJSON,
  GetWorldExperienceExperimentResponse,
  GetWorldExperienceExperimentResponseFromJSON,
  GetWorldExperienceExperimentResponseToJSON,
  GetWorldExperienceMaturityResponse,
  GetWorldExperienceMaturityResponseFromJSON,
  GetWorldExperienceMaturityResponseToJSON,
  GetWorldExperienceModerationAppealResponse,
  GetWorldExperienceModerationAppealResponseFromJSON,
  GetWorldExperienceModerationAppealResponseToJSON,
  GetWorldExperienceModerationResponse,
  GetWorldExperienceModerationResponseFromJSON,
  GetWorldExperienceModerationResponseToJSON,
  GetWorldExperiencePlaceDraftResponse,
  GetWorldExperiencePlaceDraftResponseFromJSON,
  GetWorldExperiencePlaceDraftResponseToJSON,
  GetWorldExperienceResponse,
  GetWorldExperienceResponseFromJSON,
  GetWorldExperienceResponseToJSON,
  GetWorldExperienceShopResponse,
  GetWorldExperienceShopResponseFromJSON,
  GetWorldExperienceShopResponseToJSON,
  GetWorldExperienceShowcaseResponse,
  GetWorldExperienceShowcaseResponseFromJSON,
  GetWorldExperienceShowcaseResponseToJSON,
  GetWorldFriendPlayingResponse,
  GetWorldFriendPlayingResponseFromJSON,
  GetWorldFriendPlayingResponseToJSON,
  GetWorldGameByGameResponse,
  GetWorldGameByGameResponseFromJSON,
  GetWorldGameByGameResponseToJSON,
  GetWorldGameMineAssetsUsedResponse,
  GetWorldGameMineAssetsUsedResponseFromJSON,
  GetWorldGameMineAssetsUsedResponseToJSON,
  GetWorldGameMineResponse,
  GetWorldGameMineResponseFromJSON,
  GetWorldGameMineResponseToJSON,
  GetWorldGameServerResponse,
  GetWorldGameServerResponseFromJSON,
  GetWorldGameServerResponseToJSON,
  GetWorldMatureResponse,
  GetWorldMatureResponseFromJSON,
  GetWorldMatureResponseToJSON,
  GetWorldMePrefResponse,
  GetWorldMePrefResponseFromJSON,
  GetWorldMePrefResponseToJSON,
  GetWorldParentalMeResponse,
  GetWorldParentalMeResponseFromJSON,
  GetWorldParentalMeResponseToJSON,
  GetWorldPlazaResponse,
  GetWorldPlazaResponseFromJSON,
  GetWorldPlazaResponseToJSON,
  GetWorldPolicyMeResponse,
  GetWorldPolicyMeResponseFromJSON,
  GetWorldPolicyMeResponseToJSON,
  GetWorldRatingQuestionnaireResponse,
  GetWorldRatingQuestionnaireResponseFromJSON,
  GetWorldRatingQuestionnaireResponseToJSON,
  GetWorldSearchResponse,
  GetWorldSearchResponseFromJSON,
  GetWorldSearchResponseToJSON,
  GetWorldTransparencyResponse,
  GetWorldTransparencyResponseFromJSON,
  GetWorldTransparencyResponseToJSON,
  ListWorldAppealsResponse,
  ListWorldAppealsResponseFromJSON,
  ListWorldAppealsResponseToJSON,
  ListWorldExperienceAlertsResponse,
  ListWorldExperienceAlertsResponseFromJSON,
  ListWorldExperienceAlertsResponseToJSON,
  ListWorldExperienceAuditResponse,
  ListWorldExperienceAuditResponseFromJSON,
  ListWorldExperienceAuditResponseToJSON,
  ListWorldExperienceBansResponse,
  ListWorldExperienceBansResponseFromJSON,
  ListWorldExperienceBansResponseToJSON,
  ListWorldExperienceConfigVersionsResponse,
  ListWorldExperienceConfigVersionsResponseFromJSON,
  ListWorldExperienceConfigVersionsResponseToJSON,
  ListWorldExperienceEventsResponse,
  ListWorldExperienceEventsResponseFromJSON,
  ListWorldExperienceEventsResponseToJSON,
  ListWorldExperienceExperimentsResponse,
  ListWorldExperienceExperimentsResponseFromJSON,
  ListWorldExperienceExperimentsResponseToJSON,
  ListWorldExperienceModerationReportsResponse,
  ListWorldExperienceModerationReportsResponseFromJSON,
  ListWorldExperienceModerationReportsResponseToJSON,
  ListWorldExperiencePlacePublishesResponse,
  ListWorldExperiencePlacePublishesResponseFromJSON,
  ListWorldExperiencePlacePublishesResponseToJSON,
  ListWorldExperiencePlaceVersionsResponse,
  ListWorldExperiencePlaceVersionsResponseFromJSON,
  ListWorldExperiencePlaceVersionsResponseToJSON,
  ListWorldExperiencePlacesResponse,
  ListWorldExperiencePlacesResponseFromJSON,
  ListWorldExperiencePlacesResponseToJSON,
  ListWorldExperiencePlaytestersResponse,
  ListWorldExperiencePlaytestersResponseFromJSON,
  ListWorldExperiencePlaytestersResponseToJSON,
  ListWorldExperienceServersResponse,
  ListWorldExperienceServersResponseFromJSON,
  ListWorldExperienceServersResponseToJSON,
  ListWorldExperiencesResponse,
  ListWorldExperiencesResponseFromJSON,
  ListWorldExperiencesResponseToJSON,
  ListWorldGameMineResponse,
  ListWorldGameMineResponseFromJSON,
  ListWorldGameMineResponseToJSON,
  ListWorldParentalChildrenResponse,
  ListWorldParentalChildrenResponseFromJSON,
  ListWorldParentalChildrenResponseToJSON,
  ListWorldRecentResponse,
  ListWorldRecentResponseFromJSON,
  ListWorldRecentResponseToJSON,
  ListWorldRegionsResponse,
  ListWorldRegionsResponseFromJSON,
  ListWorldRegionsResponseToJSON,
  ListWorldShopListingsResponse,
  ListWorldShopListingsResponseFromJSON,
  ListWorldShopListingsResponseToJSON,
  ListWorldTransferRequestsResponse,
  ListWorldTransferRequestsResponseFromJSON,
  ListWorldTransferRequestsResponseToJSON,
  ListWorldTransparencyResponse,
  ListWorldTransparencyResponseFromJSON,
  ListWorldTransparencyResponseToJSON,
  ReasonRequest2,
  ReasonRequest2FromJSON,
  ReasonRequest2ToJSON,
  UpdateBrandDropListingRequest,
  UpdateBrandDropListingRequestFromJSON,
  UpdateBrandDropListingRequestToJSON,
  UpdateWorldExperienceAccessLimitRequest,
  UpdateWorldExperienceAccessLimitRequestFromJSON,
  UpdateWorldExperienceAccessLimitRequestToJSON,
  UpdateWorldExperienceAlertSettingRequest,
  UpdateWorldExperienceAlertSettingRequestFromJSON,
  UpdateWorldExperienceAlertSettingRequestToJSON,
  UpdateWorldExperienceChatSettingRequest,
  UpdateWorldExperienceChatSettingRequestFromJSON,
  UpdateWorldExperienceChatSettingRequestToJSON,
  UpdateWorldExperienceConfigRequest,
  UpdateWorldExperienceConfigRequestFromJSON,
  UpdateWorldExperienceConfigRequestToJSON,
  UpdateWorldExperienceConfigValueRequest,
  UpdateWorldExperienceConfigValueRequestFromJSON,
  UpdateWorldExperienceConfigValueRequestToJSON,
  UpdateWorldExperienceEventRequest,
  UpdateWorldExperienceEventRequestFromJSON,
  UpdateWorldExperienceEventRequestToJSON,
  UpdateWorldExperienceExperimentRequest,
  UpdateWorldExperienceExperimentRequestFromJSON,
  UpdateWorldExperienceExperimentRequestToJSON,
  UpdateWorldExperienceLocalizationRequest,
  UpdateWorldExperienceLocalizationRequestFromJSON,
  UpdateWorldExperienceLocalizationRequestToJSON,
  UpdateWorldExperienceMaturityResponse,
  UpdateWorldExperienceMaturityResponseFromJSON,
  UpdateWorldExperienceMaturityResponseToJSON,
  UpdateWorldExperiencePlaceDraftRequest,
  UpdateWorldExperiencePlaceDraftRequestFromJSON,
  UpdateWorldExperiencePlaceDraftRequestToJSON,
  UpdateWorldExperiencePlaceVersionNoteRequest,
  UpdateWorldExperiencePlaceVersionNoteRequestFromJSON,
  UpdateWorldExperiencePlaceVersionNoteRequestToJSON,
  UpdateWorldExperiencePlaceVersionNoteResponse,
  UpdateWorldExperiencePlaceVersionNoteResponseFromJSON,
  UpdateWorldExperiencePlaceVersionNoteResponseToJSON,
  UpdateWorldExperiencePublishRequest,
  UpdateWorldExperiencePublishRequestFromJSON,
  UpdateWorldExperiencePublishRequestToJSON,
  UpdateWorldExperienceRequest,
  UpdateWorldExperienceRequestFromJSON,
  UpdateWorldExperienceRequestToJSON,
  UpdateWorldExperienceShowcaseResponse,
  UpdateWorldExperienceShowcaseResponseFromJSON,
  UpdateWorldExperienceShowcaseResponseToJSON,
  UpdateWorldFavoriteRequest,
  UpdateWorldFavoriteRequestFromJSON,
  UpdateWorldFavoriteRequestToJSON,
  UpdateWorldMatureRequest,
  UpdateWorldMatureRequestFromJSON,
  UpdateWorldMatureRequestToJSON,
  UpdateWorldMePrefRequest,
  UpdateWorldMePrefRequestFromJSON,
  UpdateWorldMePrefRequestToJSON,
  UpdateWorldParentalChildrenRequest,
  UpdateWorldParentalChildrenRequestFromJSON,
  UpdateWorldParentalChildrenRequestToJSON,
  UpdateWorldVoteRequest,
  UpdateWorldVoteRequestFromJSON,
  UpdateWorldVoteRequestToJSON,
  WorldExperienceConfigResponse,
  WorldExperienceConfigResponseFromJSON,
  WorldExperienceConfigResponseToJSON,
  WorldExperienceEventResponse,
  WorldExperienceEventResponseFromJSON,
  WorldExperienceEventResponseToJSON,
  WorldExperienceExperimentResponse,
  WorldExperienceExperimentResponseFromJSON,
  WorldExperienceExperimentResponseToJSON,
  WorldExperienceLocalizationResponse,
  WorldExperienceLocalizationResponseFromJSON,
  WorldExperienceLocalizationResponseToJSON,
  WorldExperiencePlaceResponse,
  WorldExperiencePlaceResponseFromJSON,
  WorldExperiencePlaceResponseToJSON,
  WorldExperiencePlaceVersionResponse,
  WorldExperiencePlaceVersionResponseFromJSON,
  WorldExperiencePlaceVersionResponseToJSON,
  WorldExperienceResponse,
  WorldExperienceResponseFromJSON,
  WorldExperienceResponseToJSON,
  WorldExperienceResponse2,
  WorldExperienceResponse2FromJSON,
  WorldExperienceResponse2ToJSON,
  WorldLinkResponse,
  WorldLinkResponseFromJSON,
  WorldLinkResponseToJSON,
  WorldParentalResponse,
  WorldParentalResponseFromJSON,
  WorldParentalResponseToJSON,
  WorldResponse2,
  WorldResponse2FromJSON,
  WorldResponse2ToJSON,
  WorldResponse3,
  WorldResponse3FromJSON,
  WorldResponse3ToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceOperationRequest {
  createWorldExperienceRequest?: CreateWorldExperienceRequest;
}

export interface CreateWorldExperienceAccessOperationRequest {
  experienceId: string;
  createWorldExperienceAccessRequest?: CreateWorldExperienceAccessRequest;
}

export interface CreateWorldExperienceAlertAckRequest {
  experienceId: string;
  alertId: string;
}

export interface CreateWorldExperienceAnalyticQueryOperationRequest {
  experienceId: string;
  createWorldExperienceAnalyticQueryRequest?: CreateWorldExperienceAnalyticQueryRequest;
}

export interface CreateWorldExperienceArchiveRequest {
  experienceId: string;
}

export interface CreateWorldExperienceBanOperationRequest {
  experienceId: string;
  createWorldExperienceBanRequest?: CreateWorldExperienceBanRequest;
}

export interface CreateWorldExperienceCloseRequest {
  experienceId: string;
}

export interface CreateWorldExperienceConfigRollbackOperationRequest {
  experienceId: string;
  createWorldExperienceConfigRollbackRequest?: CreateWorldExperienceConfigRollbackRequest;
}

export interface CreateWorldExperienceEventOperationRequest {
  experienceId: string;
  createWorldExperienceEventRequest?: CreateWorldExperienceEventRequest;
}

export interface CreateWorldExperienceEventCancelRequest {
  experienceId: string;
  eventId: string;
}

export interface CreateWorldExperienceExperimentOperationRequest {
  experienceId: string;
  createWorldExperienceExperimentRequest?: CreateWorldExperienceExperimentRequest;
}

export interface CreateWorldExperienceExperimentShipOperationRequest {
  experienceId: string;
  experimentId: string;
  createWorldExperienceExperimentShipRequest?: CreateWorldExperienceExperimentShipRequest;
}

export interface CreateWorldExperienceExperimentStartRequest {
  experienceId: string;
  experimentId: string;
}

export interface CreateWorldExperienceExperimentStopRequest {
  experienceId: string;
  experimentId: string;
  reasonRequest2?: ReasonRequest2;
}

export interface CreateWorldExperienceJoinOperationRequest {
  experienceId: string;
  createWorldExperienceJoinRequest?: CreateWorldExperienceJoinRequest;
}

export interface CreateWorldExperienceLocalizationImportRequest {
  experienceId: string;
  createInventoryCsvImportRequest?: CreateInventoryCsvImportRequest;
}

export interface CreateWorldExperienceModerationAppealRequest {
  experienceId: string;
}

export interface CreateWorldExperienceOpenRequest {
  experienceId: string;
}

export interface CreateWorldExperiencePlaceOperationRequest {
  experienceId: string;
  createWorldExperiencePlaceRequest?: CreateWorldExperiencePlaceRequest;
}

export interface CreateWorldExperiencePlaceCheckOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceCheckRequest?: CreateWorldExperiencePlaceCheckRequest;
}

export interface CreateWorldExperiencePlacePublishOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlacePublishRequest?: CreateWorldExperiencePlacePublishRequest;
}

export interface CreateWorldExperiencePlaceStartRequest {
  experienceId: string;
  placeId: string;
}

export interface CreateWorldExperiencePlaceTestRequest {
  experienceId: string;
  placeId: string;
}

export interface CreateWorldExperiencePlaceVersionOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceVersionRequest?: CreateWorldExperiencePlaceVersionRequest;
}

export interface CreateWorldExperiencePlaceVersionPublishRequest {
  experienceId: string;
  placeId: string;
  versionId: string;
}

export interface CreateWorldExperiencePlaceVersionRollbackRequest {
  experienceId: string;
  placeId: string;
  versionId: string;
}

export interface CreateWorldExperiencePlaytesterOperationRequest {
  experienceId: string;
  createWorldExperiencePlaytesterRequest?: CreateWorldExperiencePlaytesterRequest;
}

export interface CreateWorldExperiencePublishCancelRequest {
  experienceId: string;
  requestId: string;
}

export interface CreateWorldExperiencePublishHaltRequest {
  experienceId: string;
  requestId: string;
  reasonRequest2?: ReasonRequest2;
}

export interface CreateWorldExperiencePublishRolloutOperationRequest {
  experienceId: string;
  requestId: string;
  createWorldExperiencePublishRolloutRequest?: CreateWorldExperiencePublishRolloutRequest;
}

export interface CreateWorldExperiencePublishSubmitRequest {
  experienceId: string;
  requestId: string;
}

export interface CreateWorldExperienceReservedServerOperationRequest {
  experienceId: string;
  createWorldExperienceReservedServerRequest?: CreateWorldExperienceReservedServerRequest;
}

export interface CreateWorldExperienceRestoreRequest {
  experienceId: string;
}

export interface CreateWorldExperienceServerShutdownOperationRequest {
  experienceId: string;
  createWorldExperienceServerShutdownRequest?: CreateWorldExperienceServerShutdownRequest;
}

export interface CreateWorldExperienceTransferRequestOperationRequest {
  experienceId: string;
  createWorldExperienceTransferRequestRequest?: CreateWorldExperienceTransferRequestRequest;
}

export interface CreateWorldMatureVerifyOperationRequest {
  createWorldMatureVerifyRequest?: CreateWorldMatureVerifyRequest;
}

export interface CreateWorldParentalAcceptOperationRequest {
  createWorldParentalAcceptRequest?: CreateWorldParentalAcceptRequest;
}

export interface CreateWorldParentalChildrenPinOperationRequest {
  childId: string;
  createWorldParentalChildrenPinRequest?: CreateWorldParentalChildrenPinRequest;
}

export interface CreateWorldParentalChildrenUnlinkOperationRequest {
  childId: string;
  createWorldParentalChildrenUnlinkRequest?: CreateWorldParentalChildrenUnlinkRequest;
}

export interface CreateWorldRatingComputeOperationRequest {
  createWorldRatingComputeRequest?: CreateWorldRatingComputeRequest;
}

export interface CreateWorldTransferRequestAcceptRequest {
  requestId: string;
}

export interface CreateWorldTransferRequestCancelRequest {
  requestId: string;
}

export interface CreateWorldTransferRequestDeclineRequest {
  requestId: string;
}

export interface DeleteWorldExperienceOperationRequest {
  experienceId: string;
  deleteWorldExperienceRequest?: DeleteWorldExperienceRequest;
}

export interface DeleteWorldExperienceBanRequest {
  experienceId: string;
  sub: string;
}

export interface DeleteWorldExperienceLocalizationRequest {
  experienceId: string;
  locale: string;
}

export interface DeleteWorldExperiencePlaytesterRequest {
  experienceId: string;
  userId: string;
}

export interface GetWorldChartRequest {
  chart: string;
  genre?: GetWorldChartGenreEnum;
  limit?: number;
}

export interface GetWorldDiscoverExperienceRequest {
  key: string;
}

export interface GetWorldExperienceRequest {
  experienceId: string;
}

export interface GetWorldExperienceAccessLimitRequest {
  experienceId: string;
}

export interface GetWorldExperienceAlertSettingRequest {
  experienceId: string;
}

export interface GetWorldExperienceAnalyticRequest {
  experienceId: string;
  report: string;
  from?: string;
  to?: string;
  segment?: string;
  funnel?: string;
  currency?: string;
}

export interface GetWorldExperienceBanRequest {
  experienceId: string;
  sub: string;
}

export interface GetWorldExperienceChatSettingRequest {
  experienceId: string;
}

export interface GetWorldExperienceConfigRequest {
  experienceId: string;
}

export interface GetWorldExperienceExperimentRequest {
  experienceId: string;
  experimentId: string;
}

export interface GetWorldExperienceLocalizationRequest {
  experienceId: string;
}

export interface GetWorldExperienceLocalizationExportRequest {
  experienceId: string;
  locales?: string;
}

export interface GetWorldExperienceMaturityRequest {
  experienceId: string;
}

export interface GetWorldExperienceModerationRequest {
  experienceId: string;
}

export interface GetWorldExperienceModerationAppealRequest {
  experienceId: string;
}

export interface GetWorldExperiencePlaceDraftRequest {
  experienceId: string;
  placeId: string;
}

export interface GetWorldExperiencePublishRequest {
  experienceId: string;
  requestId: string;
}

export interface GetWorldExperienceShopRequest {
  experienceId: string;
}

export interface GetWorldExperienceShowcaseRequest {
  experienceId: string;
}

export interface GetWorldGameByGameRequest {
  game: string;
}

export interface GetWorldGameMineRequest {
  gameId: string;
}

export interface GetWorldGameMineAssetsUsedRequest {
  gameId: string;
}

export interface GetWorldGameServerRequest {
  game: string;
}

export interface GetWorldLinkCardGameRequest {
  game: string;
}

export interface GetWorldLinkListingRequest {
  slug: string;
}

export interface GetWorldLinkSellerRequest {
  username: string;
}

export interface GetWorldParentalChildrenRequest {
  childId: string;
  days?: number;
}

export interface GetWorldSearchRequest {
  q?: string;
  genre?: GetWorldSearchGenreEnum;
  rating?: GetWorldSearchRatingEnum;
  device?: GetWorldSearchDeviceEnum;
  players?: number;
  minThumbs?: number;
  live?: GetWorldSearchLiveEnum;
  friends?: GetWorldSearchFriendsEnum;
  limit?: number;
}

export interface GetWorldTransferRequestRequest {
  requestId: string;
}

export interface GetWorldTransparencyRequest {
  month: string;
}

export interface ListWorldExperienceAlertsRequest {
  experienceId: string;
  limit?: number;
  cursor?: string;
}

export interface ListWorldExperienceAuditRequest {
  experienceId: string;
  limit?: number;
  cursor?: string;
}

export interface ListWorldExperienceBansRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
}

export interface ListWorldExperienceConfigVersionsRequest {
  experienceId: string;
  limit?: number;
  cursor?: string;
}

export interface ListWorldExperienceEventsRequest {
  experienceId: string;
  includeEnded?: boolean;
}

export interface ListWorldExperienceExperimentsRequest {
  experienceId: string;
}

export interface ListWorldExperienceModerationReportsRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
}

export interface ListWorldExperiencePlacePublishesRequest {
  experienceId: string;
  placeId: string;
}

export interface ListWorldExperiencePlaceVersionsRequest {
  experienceId: string;
  placeId: string;
}

export interface ListWorldExperiencePlacesRequest {
  experienceId: string;
}

export interface ListWorldExperiencePlaytestersRequest {
  experienceId: string;
}

export interface ListWorldExperienceServersRequest {
  experienceId: string;
}

export interface ListWorldExperiencesRequest {
  cursor?: string;
  limit?: number;
}

export interface ListWorldGameMineRequest {
  q?: string;
  status?: ListWorldGameMineStatusEnum;
  engine?: ListWorldGameMineEngineEnum;
  genre?: string;
  template?: string;
  owner?: ListWorldGameMineOwnerEnum;
  flag?: ListWorldGameMineFlagEnum;
  sort?: ListWorldGameMineSortEnum;
}

export interface ListWorldShopListingsRequest {
  q?: string;
  limit?: number;
  experienceId?: string;
}

export interface ListWorldTransferRequestsRequest {
  direction?: ListWorldTransferRequestsDirectionEnum;
  status?: ListWorldTransferRequestsStatusEnum;
  experienceId?: string;
}

export interface UpdateWorldExperienceOperationRequest {
  experienceId: string;
  updateWorldExperienceRequest?: UpdateWorldExperienceRequest;
}

export interface UpdateWorldExperienceAccessLimitOperationRequest {
  experienceId: string;
  updateWorldExperienceAccessLimitRequest?: UpdateWorldExperienceAccessLimitRequest;
}

export interface UpdateWorldExperienceAlertSettingOperationRequest {
  experienceId: string;
  updateWorldExperienceAlertSettingRequest?: UpdateWorldExperienceAlertSettingRequest;
}

export interface UpdateWorldExperienceChatSettingOperationRequest {
  experienceId: string;
  updateWorldExperienceChatSettingRequest?: UpdateWorldExperienceChatSettingRequest;
}

export interface UpdateWorldExperienceConfigOperationRequest {
  experienceId: string;
  updateWorldExperienceConfigRequest?: UpdateWorldExperienceConfigRequest;
}

export interface UpdateWorldExperienceConfigValueOperationRequest {
  experienceId: string;
  updateWorldExperienceConfigValueRequest?: UpdateWorldExperienceConfigValueRequest;
}

export interface UpdateWorldExperienceEventOperationRequest {
  experienceId: string;
  eventId: string;
  updateWorldExperienceEventRequest?: UpdateWorldExperienceEventRequest;
}

export interface UpdateWorldExperienceExperimentOperationRequest {
  experienceId: string;
  experimentId: string;
  updateWorldExperienceExperimentRequest?: UpdateWorldExperienceExperimentRequest;
}

export interface UpdateWorldExperienceLocalizationOperationRequest {
  experienceId: string;
  updateWorldExperienceLocalizationRequest?: UpdateWorldExperienceLocalizationRequest;
}

export interface UpdateWorldExperienceMaturityRequest {
  experienceId: string;
  createWorldRatingComputeRequest?: CreateWorldRatingComputeRequest;
}

export interface UpdateWorldExperiencePlaceRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceRequest?: CreateWorldExperiencePlaceRequest;
}

export interface UpdateWorldExperiencePlaceDraftOperationRequest {
  experienceId: string;
  placeId: string;
  updateWorldExperiencePlaceDraftRequest?: UpdateWorldExperiencePlaceDraftRequest;
}

export interface UpdateWorldExperiencePlaceVersionNoteOperationRequest {
  experienceId: string;
  placeId: string;
  versionId: string;
  updateWorldExperiencePlaceVersionNoteRequest?: UpdateWorldExperiencePlaceVersionNoteRequest;
}

export interface UpdateWorldExperiencePublishOperationRequest {
  experienceId: string;
  requestId: string;
  updateWorldExperiencePublishRequest?: UpdateWorldExperiencePublishRequest;
}

export interface UpdateWorldExperienceShowcaseRequest {
  experienceId: string;
  updateBrandDropListingRequest?: UpdateBrandDropListingRequest;
}

export interface UpdateWorldFavoriteOperationRequest {
  updateWorldFavoriteRequest?: UpdateWorldFavoriteRequest;
}

export interface UpdateWorldMatureOperationRequest {
  updateWorldMatureRequest?: UpdateWorldMatureRequest;
}

export interface UpdateWorldMePrefOperationRequest {
  updateWorldMePrefRequest?: UpdateWorldMePrefRequest;
}

export interface UpdateWorldParentalChildrenOperationRequest {
  childId: string;
  updateWorldParentalChildrenRequest?: UpdateWorldParentalChildrenRequest;
}

export interface UpdateWorldVoteOperationRequest {
  updateWorldVoteRequest?: UpdateWorldVoteRequest;
}

export class WorldsApi extends runtime.BaseAPI {

  /**
   * Create an experience with a start place (no version yet). Counts against the plan\'s experience limit.
   */
  async createWorldExperienceRaw(requestParameters: CreateWorldExperienceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceRequestToJSON(requestParameters.createWorldExperienceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Create an experience with a start place (no version yet). Counts against the plan\'s experience limit.
   */
  async createWorldExperience(requestParameters: CreateWorldExperienceOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldExperienceResponse> {
    const response = await this.createWorldExperienceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who can play: private, friends, unlisted or public (public/unlisted need a reviewed publish).
   */
  async createWorldExperienceAccessRaw(requestParameters: CreateWorldExperienceAccessOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceAccess.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/access`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceAccessRequestToJSON(requestParameters.createWorldExperienceAccessRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Who can play: private, friends, unlisted or public (public/unlisted need a reviewed publish).
   */
  async createWorldExperienceAccess(requestParameters: CreateWorldExperienceAccessOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.createWorldExperienceAccessRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Acknowledge an alert.
   */
  async createWorldExperienceAlertAckRaw(requestParameters: CreateWorldExperienceAlertAckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceAlertAckResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceAlertAck.');
    }

    if (requestParameters.alertId === null || requestParameters.alertId === undefined) {
      throw new runtime.RequiredError('alertId','Required parameter requestParameters.alertId was null or undefined when calling createWorldExperienceAlertAck.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/alerts/{alertId}/ack`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"alertId"}}`, encodeURIComponent(String(requestParameters.alertId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceAlertAckResponseFromJSON(jsonValue));
  }

  /**
   * Acknowledge an alert.
   */
  async createWorldExperienceAlertAck(requestParameters: CreateWorldExperienceAlertAckRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceAlertAckResponse> {
    const response = await this.createWorldExperienceAlertAckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Query one custom event over ≤ 31 days: count, sum, avg or players, by day or hour, optionally grouped by a field. Groups under 50 players are suppressed.
   */
  async createWorldExperienceAnalyticQueryRaw(requestParameters: CreateWorldExperienceAnalyticQueryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceAnalyticQueryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceAnalyticQuery.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/analytics/query`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceAnalyticQueryRequestToJSON(requestParameters.createWorldExperienceAnalyticQueryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceAnalyticQueryResponseFromJSON(jsonValue));
  }

  /**
   * Query one custom event over ≤ 31 days: count, sum, avg or players, by day or hour, optionally grouped by a field. Groups under 50 players are suppressed.
   */
  async createWorldExperienceAnalyticQuery(requestParameters: CreateWorldExperienceAnalyticQueryOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceAnalyticQueryResponse> {
    const response = await this.createWorldExperienceAnalyticQueryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Archive: closes it, drains its servers, frees its plan slot; data is kept.
   */
  async createWorldExperienceArchiveRaw(requestParameters: CreateWorldExperienceArchiveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceArchive.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/archive`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Archive: closes it, drains its servers, frees its plan slot; data is kept.
   */
  async createWorldExperienceArchive(requestParameters: CreateWorldExperienceArchiveRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.createWorldExperienceArchiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ban a player from your experience: { sub, duration (seconds, null = permanent), reason, displayReason?, applyToAlts? }. Enforced at join and on every running server.
   */
  async createWorldExperienceBanRaw(requestParameters: CreateWorldExperienceBanOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceBanResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceBan.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/bans`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceBanRequestToJSON(requestParameters.createWorldExperienceBanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceBanResponseFromJSON(jsonValue));
  }

  /**
   * Ban a player from your experience: { sub, duration (seconds, null = permanent), reason, displayReason?, applyToAlts? }. Enforced at join and on every running server.
   */
  async createWorldExperienceBan(requestParameters: CreateWorldExperienceBanOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceBanResponse> {
    const response = await this.createWorldExperienceBanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make the experience private again (owner-only joins).
   */
  async createWorldExperienceCloseRaw(requestParameters: CreateWorldExperienceCloseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceClose.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/close`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Make the experience private again (owner-only joins).
   */
  async createWorldExperienceClose(requestParameters: CreateWorldExperienceCloseRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.createWorldExperienceCloseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Instant rollback: an earlier version becomes the newest one.
   */
  async createWorldExperienceConfigRollbackRaw(requestParameters: CreateWorldExperienceConfigRollbackOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceConfigResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceConfigRollback.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/configs/rollback`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceConfigRollbackRequestToJSON(requestParameters.createWorldExperienceConfigRollbackRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceConfigResponseFromJSON(jsonValue));
  }

  /**
   * Instant rollback: an earlier version becomes the newest one.
   */
  async createWorldExperienceConfigRollback(requestParameters: CreateWorldExperienceConfigRollbackOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceConfigResponse> {
    const response = await this.createWorldExperienceConfigRollbackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Schedule a live event: start and end, config values while live, an optional Messaging topic the platform publishes to at start and end.
   */
  async createWorldExperienceEventRaw(requestParameters: CreateWorldExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/events`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceEventRequestToJSON(requestParameters.createWorldExperienceEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Schedule a live event: start and end, config values while live, an optional Messaging topic the platform publishes to at start and end.
   */
  async createWorldExperienceEvent(requestParameters: CreateWorldExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceEventResponse> {
    const response = await this.createWorldExperienceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a scheduled event, or end a live one now.
   */
  async createWorldExperienceEventCancelRaw(requestParameters: CreateWorldExperienceEventCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceEventCancel.');
    }

    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling createWorldExperienceEventCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/events/{eventId}/cancel`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a scheduled event, or end a live one now.
   */
  async createWorldExperienceEventCancel(requestParameters: CreateWorldExperienceEventCancelRequest, initOverrides?: RequestInit): Promise<WorldExperienceEventResponse> {
    const response = await this.createWorldExperienceEventCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a draft experiment: 2–5 variants of config values with traffic weights (+ holdout = 100), targeting, a primary metric and guardrails, minimum 7 days.
   */
  async createWorldExperienceExperimentRaw(requestParameters: CreateWorldExperienceExperimentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperiment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceExperimentRequestToJSON(requestParameters.createWorldExperienceExperimentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Create a draft experiment: 2–5 variants of config values with traffic weights (+ holdout = 100), targeting, a primary metric and guardrails, minimum 7 days.
   */
  async createWorldExperienceExperiment(requestParameters: CreateWorldExperienceExperimentOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperimentResponse> {
    const response = await this.createWorldExperienceExperimentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ship a variant: its values become the base config for everyone and the experiment ends.
   */
  async createWorldExperienceExperimentShipRaw(requestParameters: CreateWorldExperienceExperimentShipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperimentShip.');
    }

    if (requestParameters.experimentId === null || requestParameters.experimentId === undefined) {
      throw new runtime.RequiredError('experimentId','Required parameter requestParameters.experimentId was null or undefined when calling createWorldExperienceExperimentShip.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments/{experimentId}/ship`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"experimentId"}}`, encodeURIComponent(String(requestParameters.experimentId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceExperimentShipRequestToJSON(requestParameters.createWorldExperienceExperimentShipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Ship a variant: its values become the base config for everyone and the experiment ends.
   */
  async createWorldExperienceExperimentShip(requestParameters: CreateWorldExperienceExperimentShipOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperimentResponse> {
    const response = await this.createWorldExperienceExperimentShipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start: running servers begin assigning players by their per-experience id.
   */
  async createWorldExperienceExperimentStartRaw(requestParameters: CreateWorldExperienceExperimentStartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperimentStart.');
    }

    if (requestParameters.experimentId === null || requestParameters.experimentId === undefined) {
      throw new runtime.RequiredError('experimentId','Required parameter requestParameters.experimentId was null or undefined when calling createWorldExperienceExperimentStart.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments/{experimentId}/start`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"experimentId"}}`, encodeURIComponent(String(requestParameters.experimentId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Start: running servers begin assigning players by their per-experience id.
   */
  async createWorldExperienceExperimentStart(requestParameters: CreateWorldExperienceExperimentStartRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperimentResponse> {
    const response = await this.createWorldExperienceExperimentStartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop: every player sees the base config again.
   */
  async createWorldExperienceExperimentStopRaw(requestParameters: CreateWorldExperienceExperimentStopRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperimentStop.');
    }

    if (requestParameters.experimentId === null || requestParameters.experimentId === undefined) {
      throw new runtime.RequiredError('experimentId','Required parameter requestParameters.experimentId was null or undefined when calling createWorldExperienceExperimentStop.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments/{experimentId}/stop`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"experimentId"}}`, encodeURIComponent(String(requestParameters.experimentId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequest2ToJSON(requestParameters.reasonRequest2),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Stop: every player sees the base config again.
   */
  async createWorldExperienceExperimentStop(requestParameters: CreateWorldExperienceExperimentStopRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperimentResponse> {
    const response = await this.createWorldExperienceExperimentStopRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join as the token\'s owner: a server and a 60-second single-use ticket for wss …/v1/realtime/worlds/{serverId}. 202 while a new server boots.
   */
  async createWorldExperienceJoinRaw(requestParameters: CreateWorldExperienceJoinOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceJoinResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceJoin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/join`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceJoinRequestToJSON(requestParameters.createWorldExperienceJoinRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join as the token\'s owner: a server and a 60-second single-use ticket for wss …/v1/realtime/worlds/{serverId}. 202 while a new server boots.
   */
  async createWorldExperienceJoin(requestParameters: CreateWorldExperienceJoinOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceJoinResponse> {
    const response = await this.createWorldExperienceJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import a sheet: { csv } with a \"key\" column then one column per language code; rows @name and @description carry the game listing. { dryRun: true } previews (issues with line and column) without saving; an error refuses the whole import.
   */
  async createWorldExperienceLocalizationImportRaw(requestParameters: CreateWorldExperienceLocalizationImportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceLocalizationImportResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceLocalizationImport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/localization/import`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryCsvImportRequestToJSON(requestParameters.createInventoryCsvImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceLocalizationImportResponseFromJSON(jsonValue));
  }

  /**
   * Import a sheet: { csv } with a \"key\" column then one column per language code; rows @name and @description carry the game listing. { dryRun: true } previews (issues with line and column) without saving; an error refuses the whole import.
   */
  async createWorldExperienceLocalizationImport(requestParameters: CreateWorldExperienceLocalizationImportRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceLocalizationImportResponse> {
    const response = await this.createWorldExperienceLocalizationImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Appeal a moderation decision on your game within 6 months (183 days): { kind: action | game | version | asset, targetId (from GET …/moderation/appeals targets), reason (20-4000 characters), evidence?: up to 5 https links }. The older shape { actionId, statement } still appeals an action. One open appeal per decision; a different reviewer answers and you are notified.
   */
  async createWorldExperienceModerationAppealRaw(requestParameters: CreateWorldExperienceModerationAppealRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceModerationAppealResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceModerationAppeal.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/moderation/appeals`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceModerationAppealResponseFromJSON(jsonValue));
  }

  /**
   * Appeal a moderation decision on your game within 6 months (183 days): { kind: action | game | version | asset, targetId (from GET …/moderation/appeals targets), reason (20-4000 characters), evidence?: up to 5 https links }. The older shape { actionId, statement } still appeals an action. One open appeal per decision; a different reviewer answers and you are notified.
   */
  async createWorldExperienceModerationAppeal(requestParameters: CreateWorldExperienceModerationAppealRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceModerationAppealResponse> {
    const response = await this.createWorldExperienceModerationAppealRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open the experience to players (needs a published start place).
   */
  async createWorldExperienceOpenRaw(requestParameters: CreateWorldExperienceOpenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceOpen.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/open`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Open the experience to players (needs a published start place).
   */
  async createWorldExperienceOpen(requestParameters: CreateWorldExperienceOpenRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.createWorldExperienceOpenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a place (at most 10 per experience in P1).
   */
  async createWorldExperiencePlaceRaw(requestParameters: CreateWorldExperiencePlaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlace.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceRequestToJSON(requestParameters.createWorldExperiencePlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Add a place (at most 10 per experience in P1).
   */
  async createWorldExperiencePlace(requestParameters: CreateWorldExperiencePlaceOperationRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceResponse> {
    const response = await this.createWorldExperiencePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run the publish checks (script lint, budgets, shop-object listings) on a project. Writes nothing.
   */
  async createWorldExperiencePlaceCheckRaw(requestParameters: CreateWorldExperiencePlaceCheckOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceCheckResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceCheck.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceCheck.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/checks`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceCheckRequestToJSON(requestParameters.createWorldExperiencePlaceCheckRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceCheckResponseFromJSON(jsonValue));
  }

  /**
   * Run the publish checks (script lint, budgets, shop-object listings) on a project. Writes nothing.
   */
  async createWorldExperiencePlaceCheck(requestParameters: CreateWorldExperiencePlaceCheckOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceCheckResponse> {
    const response = await this.createWorldExperiencePlaceCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Step 1: run checks and freeze a version (the saved draft, or an uploaded versionId). Blocking problems answer 400 with the list.
   */
  async createWorldExperiencePlacePublishRaw(requestParameters: CreateWorldExperiencePlacePublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlacePublish.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlacePublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlacePublishRequestToJSON(requestParameters.createWorldExperiencePlacePublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Step 1: run checks and freeze a version (the saved draft, or an uploaded versionId). Blocking problems answer 400 with the list.
   */
  async createWorldExperiencePlacePublish(requestParameters: CreateWorldExperiencePlacePublishOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.createWorldExperiencePlacePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make this the start place (where a plain join lands).
   */
  async createWorldExperiencePlaceStartRaw(requestParameters: CreateWorldExperiencePlaceStartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStart.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStart.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/start`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Make this the start place (where a plain join lands).
   */
  async createWorldExperiencePlaceStart(requestParameters: CreateWorldExperiencePlaceStartRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceResponse> {
    const response = await this.createWorldExperiencePlaceStartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cloud playtest: a private test version from the saved draft, joined on a fleet server (owner only, never live). 202 while it boots.
   */
  async createWorldExperiencePlaceTestRaw(requestParameters: CreateWorldExperiencePlaceTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceTestResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceTest.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceTest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/test`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceTestResponseFromJSON(jsonValue));
  }

  /**
   * Cloud playtest: a private test version from the saved draft, joined on a fleet server (owner only, never live). 202 while it boots.
   */
  async createWorldExperiencePlaceTest(requestParameters: CreateWorldExperiencePlaceTestRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceTestResponse> {
    const response = await this.createWorldExperiencePlaceTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Upload a version bundle (crossly-worlds-project/1). Not live until published.
   */
  async createWorldExperiencePlaceVersionRaw(requestParameters: CreateWorldExperiencePlaceVersionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceVersionResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceVersion.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceVersion.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/versions`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceVersionRequestToJSON(requestParameters.createWorldExperiencePlaceVersionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceVersionResponseFromJSON(jsonValue));
  }

  /**
   * Upload a version bundle (crossly-worlds-project/1). Not live until published.
   */
  async createWorldExperiencePlaceVersion(requestParameters: CreateWorldExperiencePlaceVersionOperationRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceVersionResponse> {
    const response = await this.createWorldExperiencePlaceVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a version current (publish or roll back). New joins land on it; older servers drain as they empty.
   */
  async createWorldExperiencePlaceVersionPublishRaw(requestParameters: CreateWorldExperiencePlaceVersionPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceVersionResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceVersionPublish.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceVersionPublish.');
    }

    if (requestParameters.versionId === null || requestParameters.versionId === undefined) {
      throw new runtime.RequiredError('versionId','Required parameter requestParameters.versionId was null or undefined when calling createWorldExperiencePlaceVersionPublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/versions/{versionId}/publish`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters.versionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceVersionResponseFromJSON(jsonValue));
  }

  /**
   * Make a version current (publish or roll back). New joins land on it; older servers drain as they empty.
   */
  async createWorldExperiencePlaceVersionPublish(requestParameters: CreateWorldExperiencePlaceVersionPublishRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceVersionResponse> {
    const response = await this.createWorldExperiencePlaceVersionPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make an earlier reviewed version current again. Unreviewed versions go through …/publishes.
   */
  async createWorldExperiencePlaceVersionRollbackRaw(requestParameters: CreateWorldExperiencePlaceVersionRollbackRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceVersionResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceVersionRollback.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceVersionRollback.');
    }

    if (requestParameters.versionId === null || requestParameters.versionId === undefined) {
      throw new runtime.RequiredError('versionId','Required parameter requestParameters.versionId was null or undefined when calling createWorldExperiencePlaceVersionRollback.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/versions/{versionId}/rollback`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters.versionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceVersionResponseFromJSON(jsonValue));
  }

  /**
   * Make an earlier reviewed version current again. Unreviewed versions go through …/publishes.
   */
  async createWorldExperiencePlaceVersionRollback(requestParameters: CreateWorldExperiencePlaceVersionRollbackRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceVersionResponse> {
    const response = await this.createWorldExperiencePlaceVersionRollbackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a playtester by Crossly handle (max 200 per game).
   */
  async createWorldExperiencePlaytesterRaw(requestParameters: CreateWorldExperiencePlaytesterOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaytesterResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaytester.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/playtesters`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaytesterRequestToJSON(requestParameters.createWorldExperiencePlaytesterRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaytesterResponseFromJSON(jsonValue));
  }

  /**
   * Add a playtester by Crossly handle (max 200 per game).
   */
  async createWorldExperiencePlaytester(requestParameters: CreateWorldExperiencePlaytesterOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaytesterResponse> {
    const response = await this.createWorldExperiencePlaytesterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Give up a publish that is not live.
   */
  async createWorldExperiencePublishCancelRaw(requestParameters: CreateWorldExperiencePublishCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePublishCancel.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldExperiencePublishCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}/cancel`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Give up a publish that is not live.
   */
  async createWorldExperiencePublishCancel(requestParameters: CreateWorldExperiencePublishCancelRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.createWorldExperiencePublishCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop a rollout: new joins go back to the current version.
   */
  async createWorldExperiencePublishHaltRaw(requestParameters: CreateWorldExperiencePublishHaltRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePublishHalt.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldExperiencePublishHalt.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequest2ToJSON(requestParameters.reasonRequest2),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Stop a rollout: new joins go back to the current version.
   */
  async createWorldExperiencePublishHalt(requestParameters: CreateWorldExperiencePublishHaltRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.createWorldExperiencePublishHaltRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Step 7: serve the approved version to percent (1–100) of new joins; 100 makes it current. Crash-heavy rollouts halt automatically.
   */
  async createWorldExperiencePublishRolloutRaw(requestParameters: CreateWorldExperiencePublishRolloutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePublishRollout.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldExperiencePublishRollout.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}/rollout`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePublishRolloutRequestToJSON(requestParameters.createWorldExperiencePublishRolloutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Step 7: serve the approved version to percent (1–100) of new joins; 100 makes it current. Crash-heavy rollouts halt automatically.
   */
  async createWorldExperiencePublishRollout(requestParameters: CreateWorldExperiencePublishRolloutOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.createWorldExperiencePublishRolloutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Step 6: moderation. First publishes and script changes go to a person (24 h SLA); layout-only and private publishes are approved automatically.
   */
  async createWorldExperiencePublishSubmitRaw(requestParameters: CreateWorldExperiencePublishSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePublishSubmit.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldExperiencePublishSubmit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}/submit`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Step 6: moderation. First publishes and script changes go to a person (24 h SLA); layout-only and private publishes are approved automatically.
   */
  async createWorldExperiencePublishSubmit(requestParameters: CreateWorldExperiencePublishSubmitRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.createWorldExperiencePublishSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An access code for a reserved server of a place (teleports, matches, tournaments). The code is shown once.
   */
  async createWorldExperienceReservedServerRaw(requestParameters: CreateWorldExperienceReservedServerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceReservedServerResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceReservedServer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/reserved-servers`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceReservedServerRequestToJSON(requestParameters.createWorldExperienceReservedServerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceReservedServerResponseFromJSON(jsonValue));
  }

  /**
   * An access code for a reserved server of a place (teleports, matches, tournaments). The code is shown once.
   */
  async createWorldExperienceReservedServer(requestParameters: CreateWorldExperienceReservedServerOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceReservedServerResponse> {
    const response = await this.createWorldExperienceReservedServerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Restore an archived game, or a deleted one within 30 days; it comes back private.
   */
  async createWorldExperienceRestoreRaw(requestParameters: CreateWorldExperienceRestoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceRestore.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/restore`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Restore an archived game, or a deleted one within 30 days; it comes back private.
   */
  async createWorldExperienceRestore(requestParameters: CreateWorldExperienceRestoreRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.createWorldExperienceRestoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Shut down servers: mode soft (default) teleports players to fresh servers of the current version first; hard stops now. scope all | outdated (only servers not on a served version).
   */
  async createWorldExperienceServerShutdownRaw(requestParameters: CreateWorldExperienceServerShutdownOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceServerShutdownResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceServerShutdown.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/servers/shutdown`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceServerShutdownRequestToJSON(requestParameters.createWorldExperienceServerShutdownRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceServerShutdownResponseFromJSON(jsonValue));
  }

  /**
   * Shut down servers: mode soft (default) teleports players to fresh servers of the current version first; hard stops now. scope all | outdated (only servers not on a served version).
   */
  async createWorldExperienceServerShutdown(requestParameters: CreateWorldExperienceServerShutdownOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceServerShutdownResponse> {
    const response = await this.createWorldExperienceServerShutdownRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask another Crossly account (handle or email) to take over a 3D game you own. One waiting request per game; it expires after 14 days.
   */
  async createWorldExperienceTransferRequestRaw(requestParameters: CreateWorldExperienceTransferRequestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceTransferRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/transfer-requests`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceTransferRequestRequestToJSON(requestParameters.createWorldExperienceTransferRequestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse2FromJSON(jsonValue));
  }

  /**
   * Ask another Crossly account (handle or email) to take over a 3D game you own. One waiting request per game; it expires after 14 days.
   */
  async createWorldExperienceTransferRequest(requestParameters: CreateWorldExperienceTransferRequestOperationRequest, initOverrides?: RequestInit): Promise<WorldResponse2> {
    const response = await this.createWorldExperienceTransferRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start the ID check Mature needs (Stripe Identity: photo ID + selfie; the date of birth is read off the ID). Returns a hosted URL and client secret, or alreadyVerified.
   */
  async createWorldMatureVerifyRaw(requestParameters: CreateWorldMatureVerifyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMatureVerifyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/mature/verify`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldMatureVerifyRequestToJSON(requestParameters.createWorldMatureVerifyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMatureVerifyResponseFromJSON(jsonValue));
  }

  /**
   * Start the ID check Mature needs (Stripe Identity: photo ID + selfie; the date of birth is read off the ID). Returns a hosted URL and client secret, or alreadyVerified.
   */
  async createWorldMatureVerify(requestParameters: CreateWorldMatureVerifyOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldMatureVerifyResponse> {
    const response = await this.createWorldMatureVerifyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept a child\'s invite as the parent: { code, pin }. The parent must be an ID-verified adult (18+ by the date of birth on the ID). The PIN protects every later change.
   */
  async createWorldParentalAcceptRaw(requestParameters: CreateWorldParentalAcceptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldParentalResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/accept`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldParentalAcceptRequestToJSON(requestParameters.createWorldParentalAcceptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldParentalResponseFromJSON(jsonValue));
  }

  /**
   * Accept a child\'s invite as the parent: { code, pin }. The parent must be an ID-verified adult (18+ by the date of birth on the ID). The PIN protects every later change.
   */
  async createWorldParentalAccept(requestParameters: CreateWorldParentalAcceptOperationRequest = {}, initOverrides?: RequestInit): Promise<WorldParentalResponse> {
    const response = await this.createWorldParentalAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change the parent PIN: { pin, newPin } (4-8 digits). Five wrong PINs lock changes for 15 minutes.
   */
  async createWorldParentalChildrenPinRaw(requestParameters: CreateWorldParentalChildrenPinOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldParentalChildrenPinResponse>> {
    if (requestParameters.childId === null || requestParameters.childId === undefined) {
      throw new runtime.RequiredError('childId','Required parameter requestParameters.childId was null or undefined when calling createWorldParentalChildrenPin.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/children/{childId}/pin`.replace(`{${"childId"}}`, encodeURIComponent(String(requestParameters.childId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldParentalChildrenPinRequestToJSON(requestParameters.createWorldParentalChildrenPinRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldParentalChildrenPinResponseFromJSON(jsonValue));
  }

  /**
   * Change the parent PIN: { pin, newPin } (4-8 digits). Five wrong PINs lock changes for 15 minutes.
   */
  async createWorldParentalChildrenPin(requestParameters: CreateWorldParentalChildrenPinOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldParentalChildrenPinResponse> {
    const response = await this.createWorldParentalChildrenPinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove the parent link (and its limits) with your PIN: { pin }.
   */
  async createWorldParentalChildrenUnlinkRaw(requestParameters: CreateWorldParentalChildrenUnlinkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDiscordResponse>> {
    if (requestParameters.childId === null || requestParameters.childId === undefined) {
      throw new runtime.RequiredError('childId','Required parameter requestParameters.childId was null or undefined when calling createWorldParentalChildrenUnlink.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/children/{childId}/unlink`.replace(`{${"childId"}}`, encodeURIComponent(String(requestParameters.childId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldParentalChildrenUnlinkRequestToJSON(requestParameters.createWorldParentalChildrenUnlinkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDiscordResponseFromJSON(jsonValue));
  }

  /**
   * Remove the parent link (and its limits) with your PIN: { pin }.
   */
  async createWorldParentalChildrenUnlink(requestParameters: CreateWorldParentalChildrenUnlinkOperationRequest, initOverrides?: RequestInit): Promise<DeleteDiscordResponse> {
    const response = await this.createWorldParentalChildrenUnlinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An under-18 account asks for a parent: a one-time code (72 hours) the parent enters while signed in to their own account. Replaces any pending code.
   */
  async createWorldParentalInviteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldParentalInviteResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/invite`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldParentalInviteResponseFromJSON(jsonValue));
  }

  /**
   * An under-18 account asks for a parent: a one-time code (72 hours) the parent enters while signed in to their own account. Replaces any pending code.
   */
  async createWorldParentalInvite(initOverrides?: RequestInit): Promise<CreateWorldParentalInviteResponse> {
    const response = await this.createWorldParentalInviteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rate a set of questionnaire answers exactly as publishing does: { answers } → rating (null when refused), reasons, content descriptors, interactive notices and refusals.
   */
  async createWorldRatingComputeRaw(requestParameters: CreateWorldRatingComputeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldRatingComputeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/rating/compute`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldRatingComputeRequestToJSON(requestParameters.createWorldRatingComputeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldRatingComputeResponseFromJSON(jsonValue));
  }

  /**
   * Rate a set of questionnaire answers exactly as publishing does: { answers } → rating (null when refused), reasons, content descriptors, interactive notices and refusals.
   */
  async createWorldRatingCompute(requestParameters: CreateWorldRatingComputeOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldRatingComputeResponse> {
    const response = await this.createWorldRatingComputeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a player (targetSub), the experience, an object (targetInstanceId) or a chat line (chatLineId). Crossly attaches the server, place version and its own chat log; you send ids only.
   */
  async createWorldReportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldReportResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/reports`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldReportResponseFromJSON(jsonValue));
  }

  /**
   * Report a player (targetSub), the experience, an object (targetInstanceId) or a chat line (chatLineId). Crossly attaches the server, place version and its own chat log; you send ids only.
   */
  async createWorldReport(initOverrides?: RequestInit): Promise<CreateWorldReportResponse> {
    const response = await this.createWorldReportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Accept a transfer asked of you: the game becomes yours now. Earnings already credited stay with the previous owner; new sales pay you.
   */
  async createWorldTransferRequestAcceptRaw(requestParameters: CreateWorldTransferRequestAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse2>> {
    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldTransferRequestAccept.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transfer-requests/{requestId}/accept`.replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse2FromJSON(jsonValue));
  }

  /**
   * Accept a transfer asked of you: the game becomes yours now. Earnings already credited stay with the previous owner; new sales pay you.
   */
  async createWorldTransferRequestAccept(requestParameters: CreateWorldTransferRequestAcceptRequest, initOverrides?: RequestInit): Promise<WorldResponse2> {
    const response = await this.createWorldTransferRequestAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a transfer request you sent while it waits.
   */
  async createWorldTransferRequestCancelRaw(requestParameters: CreateWorldTransferRequestCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse2>> {
    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldTransferRequestCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transfer-requests/{requestId}/cancel`.replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse2FromJSON(jsonValue));
  }

  /**
   * Cancel a transfer request you sent while it waits.
   */
  async createWorldTransferRequestCancel(requestParameters: CreateWorldTransferRequestCancelRequest, initOverrides?: RequestInit): Promise<WorldResponse2> {
    const response = await this.createWorldTransferRequestCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a transfer asked of you; nothing changes.
   */
  async createWorldTransferRequestDeclineRaw(requestParameters: CreateWorldTransferRequestDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse2>> {
    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling createWorldTransferRequestDecline.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transfer-requests/{requestId}/decline`.replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse2FromJSON(jsonValue));
  }

  /**
   * Decline a transfer asked of you; nothing changes.
   */
  async createWorldTransferRequestDecline(requestParameters: CreateWorldTransferRequestDeclineRequest, initOverrides?: RequestInit): Promise<WorldResponse2> {
    const response = await this.createWorldTransferRequestDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a game (a tombstone, restorable for 30 days). Body { confirmName } = the game\'s name.
   */
  async deleteWorldExperienceRaw(requestParameters: DeleteWorldExperienceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperience.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteWorldExperienceRequestToJSON(requestParameters.deleteWorldExperienceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Delete a game (a tombstone, restorable for 30 days). Body { confirmName } = the game\'s name.
   */
  async deleteWorldExperience(requestParameters: DeleteWorldExperienceOperationRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperienceResponse> {
    const response = await this.deleteWorldExperienceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lift your experience\'s ban on a player. Bans placed by Crossly safety are lifted only by appeal.
   */
  async deleteWorldExperienceBanRaw(requestParameters: DeleteWorldExperienceBanRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperienceBanResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceBan.');
    }

    if (requestParameters.sub === null || requestParameters.sub === undefined) {
      throw new runtime.RequiredError('sub','Required parameter requestParameters.sub was null or undefined when calling deleteWorldExperienceBan.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/bans/{sub}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"sub"}}`, encodeURIComponent(String(requestParameters.sub))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperienceBanResponseFromJSON(jsonValue));
  }

  /**
   * Lift your experience\'s ban on a player. Bans placed by Crossly safety are lifted only by appeal.
   */
  async deleteWorldExperienceBan(requestParameters: DeleteWorldExperienceBanRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperienceBanResponse> {
    const response = await this.deleteWorldExperienceBanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove one language (its name, description and strings).
   */
  async deleteWorldExperienceLocalizationRaw(requestParameters: DeleteWorldExperienceLocalizationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceLocalizationResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceLocalization.');
    }

    if (requestParameters.locale === null || requestParameters.locale === undefined) {
      throw new runtime.RequiredError('locale','Required parameter requestParameters.locale was null or undefined when calling deleteWorldExperienceLocalization.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/localization/{locale}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"locale"}}`, encodeURIComponent(String(requestParameters.locale))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceLocalizationResponseFromJSON(jsonValue));
  }

  /**
   * Remove one language (its name, description and strings).
   */
  async deleteWorldExperienceLocalization(requestParameters: DeleteWorldExperienceLocalizationRequest, initOverrides?: RequestInit): Promise<WorldExperienceLocalizationResponse> {
    const response = await this.deleteWorldExperienceLocalizationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a playtester.
   */
  async deleteWorldExperiencePlaytesterRaw(requestParameters: DeleteWorldExperiencePlaytesterRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperiencePlaytester.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteWorldExperiencePlaytester.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/playtesters/{userId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove a playtester.
   */
  async deleteWorldExperiencePlaytester(requestParameters: DeleteWorldExperiencePlaytesterRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperiencePlaytesterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw a pending parent invite.
   */
  async deleteWorldParentalInviteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDaoProposalResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/invite`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDaoProposalResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw a pending parent invite.
   */
  async deleteWorldParentalInvite(initOverrides?: RequestInit): Promise<DeleteDaoProposalResponse> {
    const response = await this.deleteWorldParentalInviteRaw(initOverrides);
    return await response.value();
  }

  /**
   * A chart: top-playing (players now), trending (this week vs last, retention-weighted), top-rated (Wilson lower bound of thumbs up, 10+ votes), new-rising, friends, most-favorited; ?genre= cuts it to one genre. Organic only: nothing paid.
   */
  async getWorldChartRaw(requestParameters: GetWorldChartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldChartResponse>> {
    if (requestParameters.chart === null || requestParameters.chart === undefined) {
      throw new runtime.RequiredError('chart','Required parameter requestParameters.chart was null or undefined when calling getWorldChart.');
    }

    const queryParameters: any = {};

    if (requestParameters.genre !== undefined) {
      queryParameters['genre'] = requestParameters.genre;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/charts/{chart}`.replace(`{${"chart"}}`, encodeURIComponent(String(requestParameters.chart))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldChartResponseFromJSON(jsonValue));
  }

  /**
   * A chart: top-playing (players now), trending (this week vs last, retention-weighted), top-rated (Wilson lower bound of thumbs up, 10+ votes), new-rising, friends, most-favorited; ?genre= cuts it to one genre. Organic only: nothing paid.
   */
  async getWorldChart(requestParameters: GetWorldChartRequest, initOverrides?: RequestInit): Promise<GetWorldChartResponse> {
    const response = await this.getWorldChartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An experience\'s thumbs up/down, favourites, your vote and favourite, and whether you have played enough to vote (10 minutes). key: worlds:<id>, classic:<id>, tcg:<game>, cards:<game>.
   */
  async getWorldDiscoverExperienceRaw(requestParameters: GetWorldDiscoverExperienceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse3>> {
    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldDiscoverExperience.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/discover/experiences/{key}`.replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse3FromJSON(jsonValue));
  }

  /**
   * An experience\'s thumbs up/down, favourites, your vote and favourite, and whether you have played enough to vote (10 minutes). key: worlds:<id>, classic:<id>, tcg:<game>, cards:<game>.
   */
  async getWorldDiscoverExperience(requestParameters: GetWorldDiscoverExperienceRequest, initOverrides?: RequestInit): Promise<WorldResponse3> {
    const response = await this.getWorldDiscoverExperienceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Play hub\'s rows for you: Continue playing, Friends are playing, Recommended for you, Featured (editorial, first-party capped), Top Playing, Trending, New & Rising, Top Rated, Made in Carnival Studio, Shop the world, card games, Classic games and genre rows. At most one tile is paid, always labelled \"Sponsored\", never in the first two rows or a row\'s first two places.
   */
  async getWorldDiscoverRowRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldDiscoverRowResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/discover/rows`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldDiscoverRowResponseFromJSON(jsonValue));
  }

  /**
   * The Play hub\'s rows for you: Continue playing, Friends are playing, Recommended for you, Featured (editorial, first-party capped), Top Playing, Trending, New & Rising, Top Rated, Made in Carnival Studio, Shop the world, card games, Classic games and genre rows. At most one tile is paid, always labelled \"Sponsored\", never in the first two rows or a row\'s first two places.
   */
  async getWorldDiscoverRow(initOverrides?: RequestInit): Promise<GetWorldDiscoverRowResponse> {
    const response = await this.getWorldDiscoverRowRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your experiences with its places, live CCU and server count.
   */
  async getWorldExperienceRaw(requestParameters: GetWorldExperienceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperience.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * One of your experiences with its places, live CCU and server count.
   */
  async getWorldExperience(requestParameters: GetWorldExperienceRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceResponse> {
    const response = await this.getWorldExperienceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s crew-only and country limits, and the owner\'s crew.
   */
  async getWorldExperienceAccessLimitRaw(requestParameters: GetWorldExperienceAccessLimitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAccessLimitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAccessLimit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/access-limits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAccessLimitResponseFromJSON(jsonValue));
  }

  /**
   * The game\'s crew-only and country limits, and the owner\'s crew.
   */
  async getWorldExperienceAccessLimit(requestParameters: GetWorldExperienceAccessLimitRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAccessLimitResponse> {
    const response = await this.getWorldExperienceAccessLimitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Alert rules (threshold, on/off, inbox, webhook) and quiet hours.
   */
  async getWorldExperienceAlertSettingRaw(requestParameters: GetWorldExperienceAlertSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAlertSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAlertSetting.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/alerts/settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAlertSettingResponseFromJSON(jsonValue));
  }

  /**
   * Alert rules (threshold, on/off, inbox, webhook) and quiet hours.
   */
  async getWorldExperienceAlertSetting(requestParameters: GetWorldExperienceAlertSettingRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAlertSettingResponse> {
    const response = await this.getWorldExperienceAlertSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An analytics report: overview, engagement, retention, monetization, funnels, economy, performance, custom or costs (fleet CPU-minutes, egress, estimated cost). ?from=&to= (YYYY-MM-DD), retention ?segment=, funnels ?funnel=, economy ?currency=.
   */
  async getWorldExperienceAnalyticRaw(requestParameters: GetWorldExperienceAnalyticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAnalyticResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAnalytic.');
    }

    if (requestParameters.report === null || requestParameters.report === undefined) {
      throw new runtime.RequiredError('report','Required parameter requestParameters.report was null or undefined when calling getWorldExperienceAnalytic.');
    }

    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.segment !== undefined) {
      queryParameters['segment'] = requestParameters.segment;
    }

    if (requestParameters.funnel !== undefined) {
      queryParameters['funnel'] = requestParameters.funnel;
    }

    if (requestParameters.currency !== undefined) {
      queryParameters['currency'] = requestParameters.currency;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/analytics/{report}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"report"}}`, encodeURIComponent(String(requestParameters.report))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAnalyticResponseFromJSON(jsonValue));
  }

  /**
   * An analytics report: overview, engagement, retention, monetization, funnels, economy, performance, custom or costs (fleet CPU-minutes, egress, estimated cost). ?from=&to= (YYYY-MM-DD), retention ?segment=, funnels ?funnel=, economy ?currency=.
   */
  async getWorldExperienceAnalytic(requestParameters: GetWorldExperienceAnalyticRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAnalyticResponse> {
    const response = await this.getWorldExperienceAnalyticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The live ban on one player, or 404.
   */
  async getWorldExperienceBanRaw(requestParameters: GetWorldExperienceBanRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceBanResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceBan.');
    }

    if (requestParameters.sub === null || requestParameters.sub === undefined) {
      throw new runtime.RequiredError('sub','Required parameter requestParameters.sub was null or undefined when calling getWorldExperienceBan.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/bans/{sub}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"sub"}}`, encodeURIComponent(String(requestParameters.sub))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceBanResponseFromJSON(jsonValue));
  }

  /**
   * The live ban on one player, or 404.
   */
  async getWorldExperienceBan(requestParameters: GetWorldExperienceBanRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceBanResponse> {
    const response = await this.getWorldExperienceBanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s text chat setting and filter level.
   */
  async getWorldExperienceChatSettingRaw(requestParameters: GetWorldExperienceChatSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceChatSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceChatSetting.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/chat-settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceChatSettingResponseFromJSON(jsonValue));
  }

  /**
   * The game\'s text chat setting and filter level.
   */
  async getWorldExperienceChatSetting(requestParameters: GetWorldExperienceChatSettingRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceChatSettingResponse> {
    const response = await this.getWorldExperienceChatSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The remote config document ({ values, rules }) and its version.
   */
  async getWorldExperienceConfigRaw(requestParameters: GetWorldExperienceConfigRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceConfigResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceConfig.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/configs`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceConfigResponseFromJSON(jsonValue));
  }

  /**
   * The remote config document ({ values, rules }) and its version.
   */
  async getWorldExperienceConfig(requestParameters: GetWorldExperienceConfigRequest, initOverrides?: RequestInit): Promise<WorldExperienceConfigResponse> {
    const response = await this.getWorldExperienceConfigRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Results per variant: n, mean, lift, fixed and always-valid 95% intervals, the verdict and a sample-size estimate.
   */
  async getWorldExperienceExperimentRaw(requestParameters: GetWorldExperienceExperimentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceExperiment.');
    }

    if (requestParameters.experimentId === null || requestParameters.experimentId === undefined) {
      throw new runtime.RequiredError('experimentId','Required parameter requestParameters.experimentId was null or undefined when calling getWorldExperienceExperiment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments/{experimentId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"experimentId"}}`, encodeURIComponent(String(requestParameters.experimentId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Results per variant: n, mean, lift, fixed and always-valid 95% intervals, the verdict and a sample-size estimate.
   */
  async getWorldExperienceExperiment(requestParameters: GetWorldExperienceExperimentRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceExperimentResponse> {
    const response = await this.getWorldExperienceExperimentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A game\'s translations: per language its name, description and in-game strings (key -> text), the English source (the game\'s Details and string table) and what each language still misses.
   */
  async getWorldExperienceLocalizationRaw(requestParameters: GetWorldExperienceLocalizationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceLocalizationResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceLocalization.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/localization`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceLocalizationResponseFromJSON(jsonValue));
  }

  /**
   * A game\'s translations: per language its name, description and in-game strings (key -> text), the English source (the game\'s Details and string table) and what each language still misses.
   */
  async getWorldExperienceLocalization(requestParameters: GetWorldExperienceLocalizationRequest, initOverrides?: RequestInit): Promise<WorldExperienceLocalizationResponse> {
    const response = await this.getWorldExperienceLocalizationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s translations as one CSV sheet (key, en, then each language; ?locales=es,fr picks the columns).
   */
  async getWorldExperienceLocalizationExportRaw(requestParameters: GetWorldExperienceLocalizationExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceLocalizationExport.');
    }

    const queryParameters: any = {};

    if (requestParameters.locales !== undefined) {
      queryParameters['locales'] = requestParameters.locales;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/localization/export`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * The game\'s translations as one CSV sheet (key, en, then each language; ?locales=es,fr picks the columns).
   */
  async getWorldExperienceLocalizationExport(requestParameters: GetWorldExperienceLocalizationExportRequest, initOverrides?: RequestInit): Promise<string> {
    const response = await this.getWorldExperienceLocalizationExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The content maturity questionnaire: questions, answers, the published rating and any rating waiting for the next publish.
   */
  async getWorldExperienceMaturityRaw(requestParameters: GetWorldExperienceMaturityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMaturityResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMaturity.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/maturity`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMaturityResponseFromJSON(jsonValue));
  }

  /**
   * The content maturity questionnaire: questions, answers, the published rating and any rating waiting for the next publish.
   */
  async getWorldExperienceMaturity(requestParameters: GetWorldExperienceMaturityRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMaturityResponse> {
    const response = await this.getWorldExperienceMaturityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Moderation status of your experience: holds (unlisted / taken down), the latest review, the automated scan, strikes, trusted-lane status, open reports and live bans.
   */
  async getWorldExperienceModerationRaw(requestParameters: GetWorldExperienceModerationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceModerationResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceModeration.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/moderation`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceModerationResponseFromJSON(jsonValue));
  }

  /**
   * Moderation status of your experience: holds (unlisted / taken down), the latest review, the automated scan, strikes, trusted-lane status, open reports and live bans.
   */
  async getWorldExperienceModeration(requestParameters: GetWorldExperienceModerationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceModerationResponse> {
    const response = await this.getWorldExperienceModerationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you can appeal on your game and every appeal of it: data.targets (Crossly\'s actions, a moderation hold, rejected versions, blocked assets; each with appealableUntil and its latest appeal) and data.appeals (newest first: kind, status open | upheld | overturned, reason, evidence, the reviewer\'s note).
   */
  async getWorldExperienceModerationAppealRaw(requestParameters: GetWorldExperienceModerationAppealRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceModerationAppealResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceModerationAppeal.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/moderation/appeals`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceModerationAppealResponseFromJSON(jsonValue));
  }

  /**
   * What you can appeal on your game and every appeal of it: data.targets (Crossly\'s actions, a moderation hold, rejected versions, blocked assets; each with appealableUntil and its latest appeal) and data.appeals (newest first: kind, status open | upheld | overturned, reason, evidence, the reviewer\'s note).
   */
  async getWorldExperienceModerationAppeal(requestParameters: GetWorldExperienceModerationAppealRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceModerationAppealResponse> {
    const response = await this.getWorldExperienceModerationAppealRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Studio draft of a place ({ world, place }, revision). Falls back to the current version, or an empty place.
   */
  async getWorldExperiencePlaceDraftRaw(requestParameters: GetWorldExperiencePlaceDraftRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceDraftResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceDraft.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceDraft.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/draft`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceDraftResponseFromJSON(jsonValue));
  }

  /**
   * The Studio draft of a place ({ world, place }, revision). Falls back to the current version, or an empty place.
   */
  async getWorldExperiencePlaceDraft(requestParameters: GetWorldExperiencePlaceDraftRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceDraftResponse> {
    const response = await this.getWorldExperiencePlaceDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One publish with its review state and rollout.
   */
  async getWorldExperiencePublishRaw(requestParameters: GetWorldExperiencePublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePublish.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling getWorldExperiencePublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * One publish with its review state and rollout.
   */
  async getWorldExperiencePublish(requestParameters: GetWorldExperiencePublishRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.getWorldExperiencePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An open experience\'s way back to commerce: its creator\'s shop and how many live listings it has.
   */
  async getWorldExperienceShopRaw(requestParameters: GetWorldExperienceShopRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceShopResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceShop.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/shop`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceShopResponseFromJSON(jsonValue));
  }

  /**
   * An open experience\'s way back to commerce: its creator\'s shop and how many live listings it has.
   */
  async getWorldExperienceShop(requestParameters: GetWorldExperienceShopRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceShopResponse> {
    const response = await this.getWorldExperienceShopRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The listings the game\'s page showcases, and the owner\'s live Crossly listings that can be picked.
   */
  async getWorldExperienceShowcaseRaw(requestParameters: GetWorldExperienceShowcaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceShowcaseResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceShowcase.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/showcase`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceShowcaseResponseFromJSON(jsonValue));
  }

  /**
   * The listings the game\'s page showcases, and the owner\'s live Crossly listings that can be picked.
   */
  async getWorldExperienceShowcase(requestParameters: GetWorldExperienceShowcaseRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceShowcaseResponse> {
    const response = await this.getWorldExperienceShowcaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your friends (mutual follows) and where each is playing right now, with the link that joins them.
   */
  async getWorldFriendPlayingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldFriendPlayingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/friends/playing`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldFriendPlayingResponseFromJSON(jsonValue));
  }

  /**
   * Your friends (mutual follows) and where each is playing right now, with the link that joins them.
   */
  async getWorldFriendPlaying(initOverrides?: RequestInit): Promise<GetWorldFriendPlayingResponse> {
    const response = await this.getWorldFriendPlayingRaw(initOverrides);
    return await response.value();
  }

  /**
   * A game\'s page, as the /games launcher shows it: the tile (players now, thumbs-up %, friends inside), description, tags, creator (Crossly for its own), rating with its content descriptors, visits, created and updated, release notes, gallery, what it sells (bought through Crossly checkout) and the Crossly World app link. :game is a Worlds experience id or any experience key.
   */
  async getWorldGameByGameRaw(requestParameters: GetWorldGameByGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameByGameResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getWorldGameByGame.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/games/{game}`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameByGameResponseFromJSON(jsonValue));
  }

  /**
   * A game\'s page, as the /games launcher shows it: the tile (players now, thumbs-up %, friends inside), description, tags, creator (Crossly for its own), rating with its content descriptors, visits, created and updated, release notes, gallery, what it sells (bought through Crossly checkout) and the Crossly World app link. :game is a Worlds experience id or any experience key.
   */
  async getWorldGameByGame(requestParameters: GetWorldGameByGameRequest, initOverrides?: RequestInit): Promise<GetWorldGameByGameResponse> {
    const response = await this.getWorldGameByGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A game\'s summary: status, timeline, the sub-pages you may open, health and next steps.
   */
  async getWorldGameMineRaw(requestParameters: GetWorldGameMineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameMineResponse>> {
    if (requestParameters.gameId === null || requestParameters.gameId === undefined) {
      throw new runtime.RequiredError('gameId','Required parameter requestParameters.gameId was null or undefined when calling getWorldGameMine.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/games/mine/{gameId}`.replace(`{${"gameId"}}`, encodeURIComponent(String(requestParameters.gameId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameMineResponseFromJSON(jsonValue));
  }

  /**
   * A game\'s summary: status, timeline, the sub-pages you may open, health and next steps.
   */
  async getWorldGameMine(requestParameters: GetWorldGameMineRequest, initOverrides?: RequestInit): Promise<GetWorldGameMineResponse> {
    const response = await this.getWorldGameMineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Everything a game\'s published build ships (Assets used): models, sounds, images, scripts, Toolbox assets and other files, each with the places that ship it. A 3D world reads each place\'s current version; a Classic game its latest reviewed package version.
   */
  async getWorldGameMineAssetsUsedRaw(requestParameters: GetWorldGameMineAssetsUsedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameMineAssetsUsedResponse>> {
    if (requestParameters.gameId === null || requestParameters.gameId === undefined) {
      throw new runtime.RequiredError('gameId','Required parameter requestParameters.gameId was null or undefined when calling getWorldGameMineAssetsUsed.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/games/mine/{gameId}/assets-used`.replace(`{${"gameId"}}`, encodeURIComponent(String(requestParameters.gameId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameMineAssetsUsedResponseFromJSON(jsonValue));
  }

  /**
   * Everything a game\'s published build ships (Assets used): models, sounds, images, scripts, Toolbox assets and other files, each with the places that ship it. A 3D world reads each place\'s current version; a Classic game its latest reviewed package version.
   */
  async getWorldGameMineAssetsUsed(requestParameters: GetWorldGameMineAssetsUsedRequest, initOverrides?: RequestInit): Promise<GetWorldGameMineAssetsUsedResponse> {
    const response = await this.getWorldGameMineAssetsUsedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Crossly Carnival game\'s public servers that are up: players, max, whether a stranger still fits, your friends on each (friends\' servers first, then the fullest with room); and the private servers you pay for. Join one with POST /v1/worlds/experiences/:id/join { serverId }.
   */
  async getWorldGameServerRaw(requestParameters: GetWorldGameServerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameServerResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getWorldGameServer.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/games/{game}/servers`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameServerResponseFromJSON(jsonValue));
  }

  /**
   * A Crossly Carnival game\'s public servers that are up: players, max, whether a stranger still fits, your friends on each (friends\' servers first, then the fullest with room); and the private servers you pay for. Join one with POST /v1/worlds/experiences/:id/join { serverId }.
   */
  async getWorldGameServer(requestParameters: GetWorldGameServerRequest, initOverrides?: RequestInit): Promise<GetWorldGameServerResponse> {
    const response = await this.getWorldGameServerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where to play a card game: Crossly\'s own game, its Commons tables, and creator worlds that tag it.
   */
  async getWorldLinkCardGameRaw(requestParameters: GetWorldLinkCardGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldLinkResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getWorldLinkCardGame.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/links/card-game/{game}`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldLinkResponseFromJSON(jsonValue));
  }

  /**
   * Where to play a card game: Crossly\'s own game, its Commons tables, and creator worlds that tag it.
   */
  async getWorldLinkCardGame(requestParameters: GetWorldLinkCardGameRequest, initOverrides?: RequestInit): Promise<WorldLinkResponse> {
    const response = await this.getWorldLinkCardGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * \"Try it in Crossly Carnival\": open games whose live version shows this Crossly listing (its shop slug), then other games by the same seller. Links only: a sale is attributed to a game only through in-world touches its server reports.
   */
  async getWorldLinkListingRaw(requestParameters: GetWorldLinkListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldLinkResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldLinkListing.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/links/listing/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldLinkResponseFromJSON(jsonValue));
  }

  /**
   * \"Try it in Crossly Carnival\": open games whose live version shows this Crossly listing (its shop slug), then other games by the same seller. Links only: a sale is attributed to a game only through in-world touches its server reports.
   */
  async getWorldLinkListing(requestParameters: GetWorldLinkListingRequest, initOverrides?: RequestInit): Promise<WorldLinkResponse> {
    const response = await this.getWorldLinkListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * \"Games by this seller\": the seller\'s open games, best first.
   */
  async getWorldLinkSellerRaw(requestParameters: GetWorldLinkSellerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldLinkResponse>> {
    if (requestParameters.username === null || requestParameters.username === undefined) {
      throw new runtime.RequiredError('username','Required parameter requestParameters.username was null or undefined when calling getWorldLinkSeller.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/links/seller/{username}`.replace(`{${"username"}}`, encodeURIComponent(String(requestParameters.username))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldLinkResponseFromJSON(jsonValue));
  }

  /**
   * \"Games by this seller\": the seller\'s open games, best first.
   */
  async getWorldLinkSeller(requestParameters: GetWorldLinkSellerRequest, initOverrides?: RequestInit): Promise<WorldLinkResponse> {
    const response = await this.getWorldLinkSellerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mature (17+) for this account: eligible or not, the steps still to take in order (birth month, ID check, opt-in; region, parental controls and safety holds are final), and the ID age check status.
   */
  async getWorldMatureRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldMatureResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/mature`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldMatureResponseFromJSON(jsonValue));
  }

  /**
   * Mature (17+) for this account: eligible or not, the steps still to take in order (birth month, ID check, opt-in; region, parental controls and safety holds are final), and the ID age check status.
   */
  async getWorldMature(initOverrides?: RequestInit): Promise<GetWorldMatureResponse> {
    const response = await this.getWorldMatureRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly Carnival choices (whether games may see your Crossly wallet address).
   */
  async getWorldMePrefRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldMePrefResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/me/prefs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldMePrefResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly Carnival choices (whether games may see your Crossly wallet address).
   */
  async getWorldMePref(initOverrides?: RequestInit): Promise<GetWorldMePrefResponse> {
    const response = await this.getWorldMePrefRaw(initOverrides);
    return await response.value();
  }

  /**
   * One linked account with ?days= (1-90) of playtime per experience.
   */
  async getWorldParentalChildrenRaw(requestParameters: GetWorldParentalChildrenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldParentalResponse>> {
    if (requestParameters.childId === null || requestParameters.childId === undefined) {
      throw new runtime.RequiredError('childId','Required parameter requestParameters.childId was null or undefined when calling getWorldParentalChildren.');
    }

    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/children/{childId}`.replace(`{${"childId"}}`, encodeURIComponent(String(requestParameters.childId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldParentalResponseFromJSON(jsonValue));
  }

  /**
   * One linked account with ?days= (1-90) of playtime per experience.
   */
  async getWorldParentalChildren(requestParameters: GetWorldParentalChildrenRequest, initOverrides?: RequestInit): Promise<WorldParentalResponse> {
    const response = await this.getWorldParentalChildrenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * This account\'s parent link: none, pending (an invite is out) or active (the parent\'s name and the limits they set).
   */
  async getWorldParentalMeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldParentalMeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/me`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldParentalMeResponseFromJSON(jsonValue));
  }

  /**
   * This account\'s parent link: none, pending (an invite is out) or active (the parent\'s name and the limits they set).
   */
  async getWorldParentalMe(initOverrides?: RequestInit): Promise<GetWorldParentalMeResponse> {
    const response = await this.getWorldParentalMeRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Carnival Plaza district: the twelve-portal ring (a sponsored portal can only take the last slot, labelled), the new & rising row, the featured stage\'s editorial pick and four chart boards, with players now and friends inside.
   */
  async getWorldPlazaRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlazaResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/plaza`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlazaResponseFromJSON(jsonValue));
  }

  /**
   * The Carnival Plaza district: the twelve-portal ring (a sponsored portal can only take the last slot, labelled), the new & rising row, the featured stage\'s editorial pick and four chart boards, with players now and friends inside.
   */
  async getWorldPlaza(initOverrides?: RequestInit): Promise<GetWorldPlazaResponse> {
    const response = await this.getWorldPlazaRaw(initOverrides);
    return await response.value();
  }

  /**
   * What this account may do in experiences, by age and region: chat level, purchases, paid random items, trading, links, ads, contests, rating ceiling — with the reason for each \"no\".
   */
  async getWorldPolicyMeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPolicyMeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/policy/me`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPolicyMeResponseFromJSON(jsonValue));
  }

  /**
   * What this account may do in experiences, by age and region: chat level, purchases, paid random items, trading, links, ads, contests, rating ceiling — with the reason for each \"no\".
   */
  async getWorldPolicyMe(initOverrides?: RequestInit): Promise<GetWorldPolicyMeResponse> {
    const response = await this.getWorldPolicyMeRaw(initOverrides);
    return await response.value();
  }

  /**
   * The content-rating questionnaire (IARC-aligned): every question and choice, the three ratings (Everyone, Teen 13+, Mature 17+), what is never allowed, and the regions where Mature is restricted.
   */
  async getWorldRatingQuestionnaireRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldRatingQuestionnaireResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/rating/questionnaire`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldRatingQuestionnaireResponseFromJSON(jsonValue));
  }

  /**
   * The content-rating questionnaire (IARC-aligned): every question and choice, the three ratings (Everyone, Teen 13+, Mature 17+), what is never allowed, and the regions where Mature is restricted.
   */
  async getWorldRatingQuestionnaire(initOverrides?: RequestInit): Promise<GetWorldRatingQuestionnaireResponse> {
    const response = await this.getWorldRatingQuestionnaireRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search experiences by title, creator, tags and genre (typo-tolerant, synonyms such as obby / obstacle). Filters: genre, rating (everyone keeps to Everyone), device, players (one server holds at least N), minThumbs (percent), live, friends. No results suggests a chart.
   */
  async getWorldSearchRaw(requestParameters: GetWorldSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldSearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.genre !== undefined) {
      queryParameters['genre'] = requestParameters.genre;
    }

    if (requestParameters.rating !== undefined) {
      queryParameters['rating'] = requestParameters.rating;
    }

    if (requestParameters.device !== undefined) {
      queryParameters['device'] = requestParameters.device;
    }

    if (requestParameters.players !== undefined) {
      queryParameters['players'] = requestParameters.players;
    }

    if (requestParameters.minThumbs !== undefined) {
      queryParameters['minThumbs'] = requestParameters.minThumbs;
    }

    if (requestParameters.live !== undefined) {
      queryParameters['live'] = requestParameters.live;
    }

    if (requestParameters.friends !== undefined) {
      queryParameters['friends'] = requestParameters.friends;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldSearchResponseFromJSON(jsonValue));
  }

  /**
   * Search experiences by title, creator, tags and genre (typo-tolerant, synonyms such as obby / obstacle). Filters: genre, rating (everyone keeps to Everyone), device, players (one server holds at least N), minThumbs (percent), live, friends. No results suggests a chart.
   */
  async getWorldSearch(requestParameters: GetWorldSearchRequest = {}, initOverrides?: RequestInit): Promise<GetWorldSearchResponse> {
    const response = await this.getWorldSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One ownership transfer request (only its two people can read it), with the actions you may take.
   */
  async getWorldTransferRequestRaw(requestParameters: GetWorldTransferRequestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse2>> {
    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling getWorldTransferRequest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transfer-requests/{requestId}`.replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse2FromJSON(jsonValue));
  }

  /**
   * One ownership transfer request (only its two people can read it), with the actions you may take.
   */
  async getWorldTransferRequest(requestParameters: GetWorldTransferRequestRequest, initOverrides?: RequestInit): Promise<WorldResponse2> {
    const response = await this.getWorldTransferRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One month\'s transparency report (YYYY-MM): reports by reason and source, decisions and median time to decide, actions by kind and issuer, appeals and overturn rate, publish reviews, second reviews of creator bans.
   */
  async getWorldTransparencyRaw(requestParameters: GetWorldTransparencyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldTransparencyResponse>> {
    if (requestParameters.month === null || requestParameters.month === undefined) {
      throw new runtime.RequiredError('month','Required parameter requestParameters.month was null or undefined when calling getWorldTransparency.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transparency/{month}`.replace(`{${"month"}}`, encodeURIComponent(String(requestParameters.month))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldTransparencyResponseFromJSON(jsonValue));
  }

  /**
   * One month\'s transparency report (YYYY-MM): reports by reason and source, decisions and median time to decide, actions by kind and issuer, appeals and overturn rate, publish reviews, second reviews of creator bans.
   */
  async getWorldTransparency(requestParameters: GetWorldTransparencyRequest, initOverrides?: RequestInit): Promise<GetWorldTransparencyResponse> {
    const response = await this.getWorldTransparencyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your appeals and their decisions.
   */
  async listWorldAppealsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldAppealsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/appeals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldAppealsResponseFromJSON(jsonValue));
  }

  /**
   * Your appeals and their decisions.
   */
  async listWorldAppeals(initOverrides?: RequestInit): Promise<ListWorldAppealsResponse> {
    const response = await this.listWorldAppealsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Alerts that fired, newest first.
   */
  async listWorldExperienceAlertsRaw(requestParameters: ListWorldExperienceAlertsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceAlertsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceAlerts.');
    }

    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/alerts`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceAlertsResponseFromJSON(jsonValue));
  }

  /**
   * Alerts that fired, newest first.
   */
  async listWorldExperienceAlerts(requestParameters: ListWorldExperienceAlertsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceAlertsResponse> {
    const response = await this.listWorldExperienceAlertsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The live-ops audit log: every config, experiment, event and alert change, who made it, when.
   */
  async listWorldExperienceAuditRaw(requestParameters: ListWorldExperienceAuditRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceAuditResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceAudit.');
    }

    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/audit`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceAuditResponseFromJSON(jsonValue));
  }

  /**
   * The live-ops audit log: every config, experiment, event and alert change, who made it, when.
   */
  async listWorldExperienceAudit(requestParameters: ListWorldExperienceAuditRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceAuditResponse> {
    const response = await this.listWorldExperienceAuditRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Players banned from your experience (by pairwise sub), oldest first (cursor).
   */
  async listWorldExperienceBansRaw(requestParameters: ListWorldExperienceBansRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceBansResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceBans.');
    }

    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/bans`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceBansResponseFromJSON(jsonValue));
  }

  /**
   * Players banned from your experience (by pairwise sub), oldest first (cursor).
   */
  async listWorldExperienceBans(requestParameters: ListWorldExperienceBansRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceBansResponse> {
    const response = await this.listWorldExperienceBansRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Config history, newest first: who changed which keys, when.
   */
  async listWorldExperienceConfigVersionsRaw(requestParameters: ListWorldExperienceConfigVersionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceConfigVersionsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceConfigVersions.');
    }

    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/configs/versions`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceConfigVersionsResponseFromJSON(jsonValue));
  }

  /**
   * Config history, newest first: who changed which keys, when.
   */
  async listWorldExperienceConfigVersions(requestParameters: ListWorldExperienceConfigVersionsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceConfigVersionsResponse> {
    const response = await this.listWorldExperienceConfigVersionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Scheduled and live events (?includeEnded=true for history).
   */
  async listWorldExperienceEventsRaw(requestParameters: ListWorldExperienceEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceEventsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceEvents.');
    }

    const queryParameters: any = {};

    if (requestParameters.includeEnded !== undefined) {
      queryParameters['includeEnded'] = requestParameters.includeEnded;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/events`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceEventsResponseFromJSON(jsonValue));
  }

  /**
   * Scheduled and live events (?includeEnded=true for history).
   */
  async listWorldExperienceEvents(requestParameters: ListWorldExperienceEventsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceEventsResponse> {
    const response = await this.listWorldExperienceEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A/B experiments, newest first, with their live verdict.
   */
  async listWorldExperienceExperimentsRaw(requestParameters: ListWorldExperienceExperimentsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceExperimentsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceExperiments.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceExperimentsResponseFromJSON(jsonValue));
  }

  /**
   * A/B experiments, newest first, with their live verdict.
   */
  async listWorldExperienceExperiments(requestParameters: ListWorldExperienceExperimentsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceExperimentsResponse> {
    const response = await this.listWorldExperienceExperimentsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reports about your experience, newest first (cursor). Reporter identity, account ids and other players\' words are removed.
   */
  async listWorldExperienceModerationReportsRaw(requestParameters: ListWorldExperienceModerationReportsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceModerationReportsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceModerationReports.');
    }

    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/moderation/reports`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceModerationReportsResponseFromJSON(jsonValue));
  }

  /**
   * Reports about your experience, newest first (cursor). Reporter identity, account ids and other players\' words are removed.
   */
  async listWorldExperienceModerationReports(requestParameters: ListWorldExperienceModerationReportsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceModerationReportsResponse> {
    const response = await this.listWorldExperienceModerationReportsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publishes of a place, newest first: state, checks, rating, access, review, rollout.
   */
  async listWorldExperiencePlacePublishesRaw(requestParameters: ListWorldExperiencePlacePublishesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlacePublishesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlacePublishes.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling listWorldExperiencePlacePublishes.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/publishes`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlacePublishesResponseFromJSON(jsonValue));
  }

  /**
   * Publishes of a place, newest first: state, checks, rating, access, review, rollout.
   */
  async listWorldExperiencePlacePublishes(requestParameters: ListWorldExperiencePlacePublishesRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlacePublishesResponse> {
    const response = await this.listWorldExperiencePlacePublishesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Version history of a place, newest first; `current` marks the live one.
   */
  async listWorldExperiencePlaceVersionsRaw(requestParameters: ListWorldExperiencePlaceVersionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlaceVersionsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlaceVersions.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling listWorldExperiencePlaceVersions.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/versions`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlaceVersionsResponseFromJSON(jsonValue));
  }

  /**
   * Version history of a place, newest first; `current` marks the live one.
   */
  async listWorldExperiencePlaceVersions(requestParameters: ListWorldExperiencePlaceVersionsRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlaceVersionsResponse> {
    const response = await this.listWorldExperiencePlaceVersionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The places of an experience, start place first.
   */
  async listWorldExperiencePlacesRaw(requestParameters: ListWorldExperiencePlacesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlacesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlaces.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlacesResponseFromJSON(jsonValue));
  }

  /**
   * The places of an experience, start place first.
   */
  async listWorldExperiencePlaces(requestParameters: ListWorldExperiencePlacesRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlacesResponse> {
    const response = await this.listWorldExperiencePlacesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * People who may join while the game is private.
   */
  async listWorldExperiencePlaytestersRaw(requestParameters: ListWorldExperiencePlaytestersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlaytestersResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlaytesters.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/playtesters`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlaytestersResponseFromJSON(jsonValue));
  }

  /**
   * People who may join while the game is private.
   */
  async listWorldExperiencePlaytesters(requestParameters: ListWorldExperiencePlaytestersRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlaytestersResponse> {
    const response = await this.listWorldExperiencePlaytestersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live servers: place, version, region, players, health.
   */
  async listWorldExperienceServersRaw(requestParameters: ListWorldExperienceServersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceServersResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceServers.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/servers`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceServersResponseFromJSON(jsonValue));
  }

  /**
   * Live servers: place, version, region, players, health.
   */
  async listWorldExperienceServers(requestParameters: ListWorldExperienceServersRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceServersResponse> {
    const response = await this.listWorldExperienceServersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your experiences, newest first; cursor-paged (?cursor=&limit=).
   */
  async listWorldExperiencesRaw(requestParameters: ListWorldExperiencesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencesResponseFromJSON(jsonValue));
  }

  /**
   * Your experiences, newest first; cursor-paged (?cursor=&limit=).
   */
  async listWorldExperiences(requestParameters: ListWorldExperiencesRequest = {}, initOverrides?: RequestInit): Promise<ListWorldExperiencesResponse> {
    const response = await this.listWorldExperiencesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your favourite experiences that are still open, newest first.
   */
  async listWorldFavoritesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldRecentResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/favorites`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldRecentResponseFromJSON(jsonValue));
  }

  /**
   * Your favourite experiences that are still open, newest first.
   */
  async listWorldFavorites(initOverrides?: RequestInit): Promise<ListWorldRecentResponse> {
    const response = await this.listWorldFavoritesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every game you own or collaborate on, 3D worlds and Classic, filtered (?q&status&engine&genre&template&owner&flag&sort; sort=revenue = highest earning first). Each row carries revenueCents: your creator-ledger earnings from it in USD cents (null for Classic).
   */
  async listWorldGameMineRaw(requestParameters: ListWorldGameMineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldGameMineResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.engine !== undefined) {
      queryParameters['engine'] = requestParameters.engine;
    }

    if (requestParameters.genre !== undefined) {
      queryParameters['genre'] = requestParameters.genre;
    }

    if (requestParameters.template !== undefined) {
      queryParameters['template'] = requestParameters.template;
    }

    if (requestParameters.owner !== undefined) {
      queryParameters['owner'] = requestParameters.owner;
    }

    if (requestParameters.flag !== undefined) {
      queryParameters['flag'] = requestParameters.flag;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/games/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldGameMineResponseFromJSON(jsonValue));
  }

  /**
   * Every game you own or collaborate on, 3D worlds and Classic, filtered (?q&status&engine&genre&template&owner&flag&sort; sort=revenue = highest earning first). Each row carries revenueCents: your creator-ledger earnings from it in USD cents (null for Classic).
   */
  async listWorldGameMine(requestParameters: ListWorldGameMineRequest = {}, initOverrides?: RequestInit): Promise<ListWorldGameMineResponse> {
    const response = await this.listWorldGameMineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accounts you are the linked parent of: limits (max rating, chat, monthly spend), spend this month, and the last 7 days of playtime per experience.
   */
  async listWorldParentalChildrenRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldParentalChildrenResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/children`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldParentalChildrenResponseFromJSON(jsonValue));
  }

  /**
   * Accounts you are the linked parent of: limits (max rating, chat, monthly spend), spend this month, and the last 7 days of playtime per experience.
   */
  async listWorldParentalChildren(initOverrides?: RequestInit): Promise<ListWorldParentalChildrenResponse> {
    const response = await this.listWorldParentalChildrenRaw(initOverrides);
    return await response.value();
  }

  /**
   * Continue playing: what you played in the last 90 days that is still open, newest first (from what the servers recorded).
   */
  async listWorldRecentRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldRecentResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/recent`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldRecentResponseFromJSON(jsonValue));
  }

  /**
   * Continue playing: what you played in the last 90 days that is still open, newest first (from what the servers recorded).
   */
  async listWorldRecent(initOverrides?: RequestInit): Promise<ListWorldRecentResponse> {
    const response = await this.listWorldRecentRaw(initOverrides);
    return await response.value();
  }

  /**
   * Live server regions with a probe URL each: GET it a few times, send the round trips as `pings` with the join to land in the nearest region.
   */
  async listWorldRegionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldRegionsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/regions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldRegionsResponseFromJSON(jsonValue));
  }

  /**
   * Live server regions with a probe URL each: GET it a few times, send the round trips as `pings` with the join to land in the nearest region.
   */
  async listWorldRegions(initOverrides?: RequestInit): Promise<ListWorldRegionsResponse> {
    const response = await this.listWorldRegionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your live Crossly listings a game can show and sell (shop objects bind to their id).
   */
  async listWorldShopListingsRaw(requestParameters: ListWorldShopListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldShopListingsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.experienceId !== undefined) {
      queryParameters['experienceId'] = requestParameters.experienceId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/shop-listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldShopListingsResponseFromJSON(jsonValue));
  }

  /**
   * Your live Crossly listings a game can show and sell (shop objects bind to their id).
   */
  async listWorldShopListings(requestParameters: ListWorldShopListingsRequest = {}, initOverrides?: RequestInit): Promise<ListWorldShopListingsResponse> {
    const response = await this.listWorldShopListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ownership transfer requests you were asked (incoming) or sent (outgoing), newest first (?direction&status&experienceId).
   */
  async listWorldTransferRequestsRaw(requestParameters: ListWorldTransferRequestsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldTransferRequestsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.direction !== undefined) {
      queryParameters['direction'] = requestParameters.direction;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.experienceId !== undefined) {
      queryParameters['experienceId'] = requestParameters.experienceId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transfer-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldTransferRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Ownership transfer requests you were asked (incoming) or sent (outgoing), newest first (?direction&status&experienceId).
   */
  async listWorldTransferRequests(requestParameters: ListWorldTransferRequestsRequest = {}, initOverrides?: RequestInit): Promise<ListWorldTransferRequestsResponse> {
    const response = await this.listWorldTransferRequestsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Published monthly transparency reports, newest first: reports received and actions taken, by type (counts only).
   */
  async listWorldTransparencyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldTransparencyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/transparency`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldTransparencyResponseFromJSON(jsonValue));
  }

  /**
   * Published monthly transparency reports, newest first: reports received and actions taken, by type (counts only).
   */
  async listWorldTransparency(initOverrides?: RequestInit): Promise<ListWorldTransparencyResponse> {
    const response = await this.listWorldTransparencyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Edit name, description, genre, rating or icon.
   */
  async updateWorldExperienceRaw(requestParameters: UpdateWorldExperienceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperience.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceRequestToJSON(requestParameters.updateWorldExperienceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponseFromJSON(jsonValue));
  }

  /**
   * Edit name, description, genre, rating or icon.
   */
  async updateWorldExperience(requestParameters: UpdateWorldExperienceOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse> {
    const response = await this.updateWorldExperienceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Limit who can play: { crewOnly } (only members of the owner\'s crew), { countryMode: all|allow|block, countries: [\'US\', ...] }. The owner and team are never limited.
   */
  async updateWorldExperienceAccessLimitRaw(requestParameters: UpdateWorldExperienceAccessLimitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAccessLimitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceAccessLimit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/access-limits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceAccessLimitRequestToJSON(requestParameters.updateWorldExperienceAccessLimitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAccessLimitResponseFromJSON(jsonValue));
  }

  /**
   * Limit who can play: { crewOnly } (only members of the owner\'s crew), { countryMode: all|allow|block, countries: [\'US\', ...] }. The owner and team are never limited.
   */
  async updateWorldExperienceAccessLimit(requestParameters: UpdateWorldExperienceAccessLimitOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAccessLimitResponse> {
    const response = await this.updateWorldExperienceAccessLimitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change alert rules and quiet hours.
   */
  async updateWorldExperienceAlertSettingRaw(requestParameters: UpdateWorldExperienceAlertSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAlertSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceAlertSetting.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/alerts/settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceAlertSettingRequestToJSON(requestParameters.updateWorldExperienceAlertSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAlertSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change alert rules and quiet hours.
   */
  async updateWorldExperienceAlertSetting(requestParameters: UpdateWorldExperienceAlertSettingOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAlertSettingResponse> {
    const response = await this.updateWorldExperienceAlertSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn text chat off or use the strict filter for everyone (never looser than the platform).
   */
  async updateWorldExperienceChatSettingRaw(requestParameters: UpdateWorldExperienceChatSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceChatSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceChatSetting.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/chat-settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceChatSettingRequestToJSON(requestParameters.updateWorldExperienceChatSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceChatSettingResponseFromJSON(jsonValue));
  }

  /**
   * Turn text chat off or use the strict filter for everyone (never looser than the platform).
   */
  async updateWorldExperienceChatSetting(requestParameters: UpdateWorldExperienceChatSettingOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceChatSettingResponse> {
    const response = await this.updateWorldExperienceChatSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the whole config document. Running servers get it within seconds (ConfigService.Changed). baseVersion guards against overwriting a newer save (409).
   */
  async updateWorldExperienceConfigRaw(requestParameters: UpdateWorldExperienceConfigOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceConfigResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceConfig.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/configs`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceConfigRequestToJSON(requestParameters.updateWorldExperienceConfigRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceConfigResponseFromJSON(jsonValue));
  }

  /**
   * Save the whole config document. Running servers get it within seconds (ConfigService.Changed). baseVersion guards against overwriting a newer save (409).
   */
  async updateWorldExperienceConfig(requestParameters: UpdateWorldExperienceConfigOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceConfigResponse> {
    const response = await this.updateWorldExperienceConfigRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set and/or remove individual config keys.
   */
  async updateWorldExperienceConfigValueRaw(requestParameters: UpdateWorldExperienceConfigValueOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceConfigResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceConfigValue.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/configs/values`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceConfigValueRequestToJSON(requestParameters.updateWorldExperienceConfigValueRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceConfigResponseFromJSON(jsonValue));
  }

  /**
   * Set and/or remove individual config keys.
   */
  async updateWorldExperienceConfigValue(requestParameters: UpdateWorldExperienceConfigValueOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceConfigResponse> {
    const response = await this.updateWorldExperienceConfigValueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reschedule or change a scheduled event; a live event may only move its end.
   */
  async updateWorldExperienceEventRaw(requestParameters: UpdateWorldExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceEvent.');
    }

    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling updateWorldExperienceEvent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/events/{eventId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceEventRequestToJSON(requestParameters.updateWorldExperienceEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Reschedule or change a scheduled event; a live event may only move its end.
   */
  async updateWorldExperienceEvent(requestParameters: UpdateWorldExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceEventResponse> {
    const response = await this.updateWorldExperienceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a draft (a running experiment may only rename or reword).
   */
  async updateWorldExperienceExperimentRaw(requestParameters: UpdateWorldExperienceExperimentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperimentResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceExperiment.');
    }

    if (requestParameters.experimentId === null || requestParameters.experimentId === undefined) {
      throw new runtime.RequiredError('experimentId','Required parameter requestParameters.experimentId was null or undefined when calling updateWorldExperienceExperiment.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/experiments/{experimentId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"experimentId"}}`, encodeURIComponent(String(requestParameters.experimentId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceExperimentRequestToJSON(requestParameters.updateWorldExperienceExperimentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperimentResponseFromJSON(jsonValue));
  }

  /**
   * Edit a draft (a running experiment may only rename or reword).
   */
  async updateWorldExperienceExperiment(requestParameters: UpdateWorldExperienceExperimentOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperimentResponse> {
    const response = await this.updateWorldExperienceExperimentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save languages: { locales: { es: { name, description, strings: { \"shop.title\": \"Tienda\" } } } }. Each language sent replaces that language; the rest stay. English holds the source string table (its name and description are the Details).
   */
  async updateWorldExperienceLocalizationRaw(requestParameters: UpdateWorldExperienceLocalizationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceLocalizationResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceLocalization.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/localization`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceLocalizationRequestToJSON(requestParameters.updateWorldExperienceLocalizationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceLocalizationResponseFromJSON(jsonValue));
  }

  /**
   * Save languages: { locales: { es: { name, description, strings: { \"shop.title\": \"Tienda\" } } } }. Each language sent replaces that language; the rest stay. English holds the source string table (its name and description are the Details).
   */
  async updateWorldExperienceLocalization(requestParameters: UpdateWorldExperienceLocalizationOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceLocalizationResponse> {
    const response = await this.updateWorldExperienceLocalizationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer the questionnaire: { answers }. A stricter rating applies now; a looser or first Mature rating waits for the next reviewed publish (takesEffect).
   */
  async updateWorldExperienceMaturityRaw(requestParameters: UpdateWorldExperienceMaturityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceMaturityResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceMaturity.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/maturity`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldRatingComputeRequestToJSON(requestParameters.createWorldRatingComputeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceMaturityResponseFromJSON(jsonValue));
  }

  /**
   * Answer the questionnaire: { answers }. A stricter rating applies now; a looser or first Mature rating waits for the next reviewed publish (takesEffect).
   */
  async updateWorldExperienceMaturity(requestParameters: UpdateWorldExperienceMaturityRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceMaturityResponse> {
    const response = await this.updateWorldExperienceMaturityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Place settings: name, max players (1-50), fill target, social slots, empty shutdown.
   */
  async updateWorldExperiencePlaceRaw(requestParameters: UpdateWorldExperiencePlaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperiencePlaceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlace.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlace.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceRequestToJSON(requestParameters.createWorldExperiencePlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperiencePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Place settings: name, max players (1-50), fill target, social slots, empty shutdown.
   */
  async updateWorldExperiencePlace(requestParameters: UpdateWorldExperiencePlaceRequest, initOverrides?: RequestInit): Promise<WorldExperiencePlaceResponse> {
    const response = await this.updateWorldExperiencePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the draft. baseRevision is the revision you loaded (0 for none); a newer save elsewhere answers 409 draft_conflict.
   */
  async updateWorldExperiencePlaceDraftRaw(requestParameters: UpdateWorldExperiencePlaceDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceDraftResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlaceDraft.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlaceDraft.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/draft`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperiencePlaceDraftRequestToJSON(requestParameters.updateWorldExperiencePlaceDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceDraftResponseFromJSON(jsonValue));
  }

  /**
   * Save the draft. baseRevision is the revision you loaded (0 for none); a newer save elsewhere answers 409 draft_conflict.
   */
  async updateWorldExperiencePlaceDraft(requestParameters: UpdateWorldExperiencePlaceDraftOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceDraftResponse> {
    const response = await this.updateWorldExperiencePlaceDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a release version\'s changelog (the game page\'s What\'s new): { notes } up to 2000 characters.
   */
  async updateWorldExperiencePlaceVersionNoteRaw(requestParameters: UpdateWorldExperiencePlaceVersionNoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperiencePlaceVersionNoteResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlaceVersionNote.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlaceVersionNote.');
    }

    if (requestParameters.versionId === null || requestParameters.versionId === undefined) {
      throw new runtime.RequiredError('versionId','Required parameter requestParameters.versionId was null or undefined when calling updateWorldExperiencePlaceVersionNote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/versions/{versionId}/notes`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters.versionId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperiencePlaceVersionNoteRequestToJSON(requestParameters.updateWorldExperiencePlaceVersionNoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperiencePlaceVersionNoteResponseFromJSON(jsonValue));
  }

  /**
   * Edit a release version\'s changelog (the game page\'s What\'s new): { notes } up to 2000 characters.
   */
  async updateWorldExperiencePlaceVersionNote(requestParameters: UpdateWorldExperiencePlaceVersionNoteOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperiencePlaceVersionNoteResponse> {
    const response = await this.updateWorldExperiencePlaceVersionNoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Steps 2–5: details, rating questionnaire answers, access (private | friends | unlisted | public), money review acknowledgement.
   */
  async updateWorldExperiencePublishRaw(requestParameters: UpdateWorldExperiencePublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceResponse2>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePublish.');
    }

    if (requestParameters.requestId === null || requestParameters.requestId === undefined) {
      throw new runtime.RequiredError('requestId','Required parameter requestParameters.requestId was null or undefined when calling updateWorldExperiencePublish.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/publishes/{requestId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"requestId"}}`, encodeURIComponent(String(requestParameters.requestId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperiencePublishRequestToJSON(requestParameters.updateWorldExperiencePublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceResponse2FromJSON(jsonValue));
  }

  /**
   * Steps 2–5: details, rating questionnaire answers, access (private | friends | unlisted | public), money review acknowledgement.
   */
  async updateWorldExperiencePublish(requestParameters: UpdateWorldExperiencePublishOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceResponse2> {
    const response = await this.updateWorldExperiencePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the showcased listings: { listingIds } (Crossly shop slugs of the owner\'s live listings, max 12, in order).
   */
  async updateWorldExperienceShowcaseRaw(requestParameters: UpdateWorldExperienceShowcaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceShowcaseResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceShowcase.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/experiences/{experienceId}/showcase`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandDropListingRequestToJSON(requestParameters.updateBrandDropListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceShowcaseResponseFromJSON(jsonValue));
  }

  /**
   * Set the showcased listings: { listingIds } (Crossly shop slugs of the owner\'s live listings, max 12, in order).
   */
  async updateWorldExperienceShowcase(requestParameters: UpdateWorldExperienceShowcaseRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceShowcaseResponse> {
    const response = await this.updateWorldExperienceShowcaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Favourite or un-favourite an experience (idempotent).
   */
  async updateWorldFavoriteRaw(requestParameters: UpdateWorldFavoriteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/favorites`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldFavoriteRequestToJSON(requestParameters.updateWorldFavoriteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse3FromJSON(jsonValue));
  }

  /**
   * Favourite or un-favourite an experience (idempotent).
   */
  async updateWorldFavorite(requestParameters: UpdateWorldFavoriteOperationRequest = {}, initOverrides?: RequestInit): Promise<WorldResponse3> {
    const response = await this.updateWorldFavoriteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Switch \"Show Mature experiences\" on or off: { showMature }. On is refused while a final step blocks (too young, region, parental controls, safety hold); it never skips the ID check.
   */
  async updateWorldMatureRaw(requestParameters: UpdateWorldMatureOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldMatureResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/mature`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldMatureRequestToJSON(requestParameters.updateWorldMatureRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldMatureResponseFromJSON(jsonValue));
  }

  /**
   * Switch \"Show Mature experiences\" on or off: { showMature }. On is refused while a final step blocks (too young, region, parental controls, safety hold); it never skips the ID check.
   */
  async updateWorldMature(requestParameters: UpdateWorldMatureOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldMatureResponse> {
    const response = await this.updateWorldMatureRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set your Crossly Carnival choices.
   */
  async updateWorldMePrefRaw(requestParameters: UpdateWorldMePrefOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldMePrefResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/me/prefs`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldMePrefRequestToJSON(requestParameters.updateWorldMePrefRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldMePrefResponseFromJSON(jsonValue));
  }

  /**
   * Set your Crossly Carnival choices.
   */
  async updateWorldMePref(requestParameters: UpdateWorldMePrefOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldMePrefResponse> {
    const response = await this.updateWorldMePrefRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a linked account\'s limits with your PIN: { pin, settings: { maxRating: everyone|teen, chat: on|friends|off, monthlySpendLimitCents (0 = no purchases, null = no limit) } }. Enforced server-side at join, chat, the purchase prompt and checkout.
   */
  async updateWorldParentalChildrenRaw(requestParameters: UpdateWorldParentalChildrenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldParentalResponse>> {
    if (requestParameters.childId === null || requestParameters.childId === undefined) {
      throw new runtime.RequiredError('childId','Required parameter requestParameters.childId was null or undefined when calling updateWorldParentalChildren.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/parental/children/{childId}`.replace(`{${"childId"}}`, encodeURIComponent(String(requestParameters.childId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldParentalChildrenRequestToJSON(requestParameters.updateWorldParentalChildrenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldParentalResponseFromJSON(jsonValue));
  }

  /**
   * Change a linked account\'s limits with your PIN: { pin, settings: { maxRating: everyone|teen, chat: on|friends|off, monthlySpendLimitCents (0 = no purchases, null = no limit) } }. Enforced server-side at join, chat, the purchase prompt and checkout.
   */
  async updateWorldParentalChildren(requestParameters: UpdateWorldParentalChildrenOperationRequest, initOverrides?: RequestInit): Promise<WorldParentalResponse> {
    const response = await this.updateWorldParentalChildrenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Thumbs up, down, or null to withdraw: one vote per player per experience, counted only after 10 minutes of play (403 vote_needs_playtime before). A light ranking signal.
   */
  async updateWorldVoteRaw(requestParameters: UpdateWorldVoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse3>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/worlds/votes`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldVoteRequestToJSON(requestParameters.updateWorldVoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponse3FromJSON(jsonValue));
  }

  /**
   * Thumbs up, down, or null to withdraw: one vote per player per experience, counted only after 10 minutes of play (403 vote_needs_playtime before). A light ranking signal.
   */
  async updateWorldVote(requestParameters: UpdateWorldVoteOperationRequest = {}, initOverrides?: RequestInit): Promise<WorldResponse3> {
    const response = await this.updateWorldVoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetWorldChartGenreEnum {
  Shopping = 'shopping',
  Other = 'other',
  Social = 'social',
  Strategy = 'strategy',
  Hangout = 'hangout',
  Simulation = 'simulation',
  Obby = 'obby',
  Adventure = 'adventure',
  Roleplay = 'roleplay',
  Sports = 'sports',
  Arcade = 'arcade',
  CardGames = 'card_games'
}
export enum GetWorldSearchGenreEnum {
  Shopping = 'shopping',
  Other = 'other',
  Social = 'social',
  Strategy = 'strategy',
  Hangout = 'hangout',
  Simulation = 'simulation',
  Obby = 'obby',
  Adventure = 'adventure',
  Roleplay = 'roleplay',
  Sports = 'sports',
  Arcade = 'arcade',
  CardGames = 'card_games'
}
export enum GetWorldSearchRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}
export enum GetWorldSearchDeviceEnum {
  Desktop = 'desktop',
  Tablet = 'tablet',
  Phone = 'phone',
  Vr = 'vr'
}
export enum GetWorldSearchLiveEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum GetWorldSearchFriendsEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum ListWorldGameMineStatusEnum {
  Active = 'active',
  All = 'all',
  Draft = 'draft',
  Archived = 'archived',
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Friends = 'friends',
  Deleted = 'deleted'
}
export enum ListWorldGameMineEngineEnum {
  All = 'all',
  World = 'world',
  Classic = 'classic'
}
export enum ListWorldGameMineOwnerEnum {
  All = 'all',
  Shared = 'shared',
  Mine = 'mine'
}
export enum ListWorldGameMineFlagEnum {
  All = 'all',
  Reports = 'reports'
}
export enum ListWorldGameMineSortEnum {
  Name = 'name',
  Revenue = 'revenue',
  Created = 'created',
  Updated = 'updated',
  Players = 'players'
}
export enum ListWorldTransferRequestsDirectionEnum {
  All = 'all',
  Incoming = 'incoming',
  Outgoing = 'outgoing'
}
export enum ListWorldTransferRequestsStatusEnum {
  All = 'all',
  Expired = 'expired',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Accepted = 'accepted',
  Declined = 'declined'
}
