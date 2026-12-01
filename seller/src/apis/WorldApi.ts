import * as runtime from '../runtime.ts';
import {
  BodyRequest,
  BodyRequestFromJSON,
  BodyRequestToJSON,
  CreateBreakResponse,
  CreateBreakResponseFromJSON,
  CreateBreakResponseToJSON,
  CreateCosmDesignerChainAutoUnlockResponse,
  CreateCosmDesignerChainAutoUnlockResponseFromJSON,
  CreateCosmDesignerChainAutoUnlockResponseToJSON,
  CreateGamePackBreakPickRequest,
  CreateGamePackBreakPickRequestFromJSON,
  CreateGamePackBreakPickRequestToJSON,
  CreateGamePackBreakPickResponse,
  CreateGamePackBreakPickResponseFromJSON,
  CreateGamePackBreakPickResponseToJSON,
  CreateGamePackBreakResponse,
  CreateGamePackBreakResponseFromJSON,
  CreateGamePackBreakResponseToJSON,
  CreateOrderPackScanRequest,
  CreateOrderPackScanRequestFromJSON,
  CreateOrderPackScanRequestToJSON,
  CreateShowroomPlacementRequest,
  CreateShowroomPlacementRequestFromJSON,
  CreateShowroomPlacementRequestToJSON,
  CreateShowroomPlacementResponse,
  CreateShowroomPlacementResponseFromJSON,
  CreateShowroomPlacementResponseToJSON,
  CreateShowroomRequest,
  CreateShowroomRequestFromJSON,
  CreateShowroomRequestToJSON,
  CreateShowroomResponse,
  CreateShowroomResponseFromJSON,
  CreateShowroomResponseToJSON,
  CreateSpatialInviteAcceptResponse,
  CreateSpatialInviteAcceptResponseFromJSON,
  CreateSpatialInviteAcceptResponseToJSON,
  CreateSpatialSceneGrantRequest,
  CreateSpatialSceneGrantRequestFromJSON,
  CreateSpatialSceneGrantRequestToJSON,
  CreateSpatialSceneGrantResponse,
  CreateSpatialSceneGrantResponseFromJSON,
  CreateSpatialSceneGrantResponseToJSON,
  CreateSpatialSceneInviteRequest,
  CreateSpatialSceneInviteRequestFromJSON,
  CreateSpatialSceneInviteRequestToJSON,
  CreateSpatialSceneInviteResponse,
  CreateSpatialSceneInviteResponseFromJSON,
  CreateSpatialSceneInviteResponseToJSON,
  CreateSpatialSceneNodeRequest,
  CreateSpatialSceneNodeRequestFromJSON,
  CreateSpatialSceneNodeRequestToJSON,
  CreateSpatialSceneNodeResponse,
  CreateSpatialSceneNodeResponseFromJSON,
  CreateSpatialSceneNodeResponseToJSON,
  CreateSpatialScenePlaceResponse,
  CreateSpatialScenePlaceResponseFromJSON,
  CreateSpatialScenePlaceResponseToJSON,
  CreateSpatialSceneRenameRequest,
  CreateSpatialSceneRenameRequestFromJSON,
  CreateSpatialSceneRenameRequestToJSON,
  CreateSpatialSceneRequest,
  CreateSpatialSceneRequestFromJSON,
  CreateSpatialSceneRequestToJSON,
  CreateSpatialSceneShopPlaceRequest,
  CreateSpatialSceneShopPlaceRequestFromJSON,
  CreateSpatialSceneShopPlaceRequestToJSON,
  CreateSpatialSceneShopPlaceResponse,
  CreateSpatialSceneShopPlaceResponseFromJSON,
  CreateSpatialSceneShopPlaceResponseToJSON,
  CreateSpatialSceneVisibilityRequest,
  CreateSpatialSceneVisibilityRequestFromJSON,
  CreateSpatialSceneVisibilityRequestToJSON,
  CreateSpatialSceneWarehouseStockRequest,
  CreateSpatialSceneWarehouseStockRequestFromJSON,
  CreateSpatialSceneWarehouseStockRequestToJSON,
  CreateSpatialStreetApplyResponse,
  CreateSpatialStreetApplyResponseFromJSON,
  CreateSpatialStreetApplyResponseToJSON,
  CreateSpatialStreetInviteRequest,
  CreateSpatialStreetInviteRequestFromJSON,
  CreateSpatialStreetInviteRequestToJSON,
  CreateTcgCreatorGameRequest,
  CreateTcgCreatorGameRequestFromJSON,
  CreateTcgCreatorGameRequestToJSON,
  CreateVideoRequestDeclineRequest,
  CreateVideoRequestDeclineRequestFromJSON,
  CreateVideoRequestDeclineRequestToJSON,
  CreateWorldAttendantTestChatRequest,
  CreateWorldAttendantTestChatRequestFromJSON,
  CreateWorldAttendantTestChatRequestToJSON,
  CreateWorldAttendantTestChatResponse,
  CreateWorldAttendantTestChatResponseFromJSON,
  CreateWorldAttendantTestChatResponseToJSON,
  CreateWorldAvatarEquipRequest,
  CreateWorldAvatarEquipRequestFromJSON,
  CreateWorldAvatarEquipRequestToJSON,
  CreateWorldAvatarEquipResponse,
  CreateWorldAvatarEquipResponseFromJSON,
  CreateWorldAvatarEquipResponseToJSON,
  CreateWorldAvatarUnequipRequest,
  CreateWorldAvatarUnequipRequestFromJSON,
  CreateWorldAvatarUnequipRequestToJSON,
  CreateWorldAvatarUnequipResponse,
  CreateWorldAvatarUnequipResponseFromJSON,
  CreateWorldAvatarUnequipResponseToJSON,
  CreateWorldAvatarWearableRequest,
  CreateWorldAvatarWearableRequestFromJSON,
  CreateWorldAvatarWearableRequestToJSON,
  CreateWorldAvatarWearableResponse,
  CreateWorldAvatarWearableResponseFromJSON,
  CreateWorldAvatarWearableResponseToJSON,
  CreateWorldContestEntrySettlePaymentResponse,
  CreateWorldContestEntrySettlePaymentResponseFromJSON,
  CreateWorldContestEntrySettlePaymentResponseToJSON,
  CreateWorldContestJoinResponse,
  CreateWorldContestJoinResponseFromJSON,
  CreateWorldContestJoinResponseToJSON,
  CreateWorldContestResponse,
  CreateWorldContestResponseFromJSON,
  CreateWorldContestResponseToJSON,
  CreateWorldConventionAcceptRequest,
  CreateWorldConventionAcceptRequestFromJSON,
  CreateWorldConventionAcceptRequestToJSON,
  CreateWorldConventionAcceptResponse,
  CreateWorldConventionAcceptResponseFromJSON,
  CreateWorldConventionAcceptResponseToJSON,
  CreateWorldConventionApplyResponse,
  CreateWorldConventionApplyResponseFromJSON,
  CreateWorldConventionApplyResponseToJSON,
  CreateWorldConventionBoothApplyRequest,
  CreateWorldConventionBoothApplyRequestFromJSON,
  CreateWorldConventionBoothApplyRequestToJSON,
  CreateWorldConventionBoothApplyResponse,
  CreateWorldConventionBoothApplyResponseFromJSON,
  CreateWorldConventionBoothApplyResponseToJSON,
  CreateWorldConventionBoothFeeRequest,
  CreateWorldConventionBoothFeeRequestFromJSON,
  CreateWorldConventionBoothFeeRequestToJSON,
  CreateWorldConventionBoothFeeResponse,
  CreateWorldConventionBoothFeeResponseFromJSON,
  CreateWorldConventionBoothFeeResponseToJSON,
  CreateWorldConventionCheckInRequest,
  CreateWorldConventionCheckInRequestFromJSON,
  CreateWorldConventionCheckInRequestToJSON,
  CreateWorldConventionCheckInResponse,
  CreateWorldConventionCheckInResponseFromJSON,
  CreateWorldConventionCheckInResponseToJSON,
  CreateWorldConventionFullRequest,
  CreateWorldConventionFullRequestFromJSON,
  CreateWorldConventionFullRequestToJSON,
  CreateWorldConventionMessageRequest,
  CreateWorldConventionMessageRequestFromJSON,
  CreateWorldConventionMessageRequestToJSON,
  CreateWorldConventionMessageResponse,
  CreateWorldConventionMessageResponseFromJSON,
  CreateWorldConventionMessageResponseToJSON,
  CreateWorldConventionPaidRequest,
  CreateWorldConventionPaidRequestFromJSON,
  CreateWorldConventionPaidRequestToJSON,
  CreateWorldConventionRequest,
  CreateWorldConventionRequestFromJSON,
  CreateWorldConventionRequestToJSON,
  CreateWorldConventionResponse,
  CreateWorldConventionResponseFromJSON,
  CreateWorldConventionResponseToJSON,
  CreateWorldConventionSellerAssignRequest,
  CreateWorldConventionSellerAssignRequestFromJSON,
  CreateWorldConventionSellerAssignRequestToJSON,
  CreateWorldConventionSellerAssignResponse,
  CreateWorldConventionSellerAssignResponseFromJSON,
  CreateWorldConventionSellerAssignResponseToJSON,
  CreateWorldConventionSellerDecideRequest,
  CreateWorldConventionSellerDecideRequestFromJSON,
  CreateWorldConventionSellerDecideRequestToJSON,
  CreateWorldConventionWithdrawRequest,
  CreateWorldConventionWithdrawRequestFromJSON,
  CreateWorldConventionWithdrawRequestToJSON,
  CreateWorldCrewChatRequest,
  CreateWorldCrewChatRequestFromJSON,
  CreateWorldCrewChatRequestToJSON,
  CreateWorldCrewJoinRequest,
  CreateWorldCrewJoinRequestFromJSON,
  CreateWorldCrewJoinRequestToJSON,
  CreateWorldCrewJoinResponse,
  CreateWorldCrewJoinResponseFromJSON,
  CreateWorldCrewJoinResponseToJSON,
  CreateWorldCrewLeaveResponse,
  CreateWorldCrewLeaveResponseFromJSON,
  CreateWorldCrewLeaveResponseToJSON,
  CreateWorldCrewRequest,
  CreateWorldCrewRequestFromJSON,
  CreateWorldCrewRequestToJSON,
  CreateWorldCrewResponse,
  CreateWorldCrewResponseFromJSON,
  CreateWorldCrewResponseToJSON,
  CreateWorldDecorDesignRequest,
  CreateWorldDecorDesignRequestFromJSON,
  CreateWorldDecorDesignRequestToJSON,
  CreateWorldDecorDesignResponse,
  CreateWorldDecorDesignResponseFromJSON,
  CreateWorldDecorDesignResponseToJSON,
  CreateWorldDecorDesignSubmitResponse,
  CreateWorldDecorDesignSubmitResponseFromJSON,
  CreateWorldDecorDesignSubmitResponseToJSON,
  CreateWorldDecorRetractRequest,
  CreateWorldDecorRetractRequestFromJSON,
  CreateWorldDecorRetractRequestToJSON,
  CreateWorldDecorRetractResponse,
  CreateWorldDecorRetractResponseFromJSON,
  CreateWorldDecorRetractResponseToJSON,
  CreateWorldDmResponse,
  CreateWorldDmResponseFromJSON,
  CreateWorldDmResponseToJSON,
  CreateWorldFollowResponse,
  CreateWorldFollowResponseFromJSON,
  CreateWorldFollowResponseToJSON,
  CreateWorldFriendInviteRequest,
  CreateWorldFriendInviteRequestFromJSON,
  CreateWorldFriendInviteRequestToJSON,
  CreateWorldFriendInviteResponse,
  CreateWorldFriendInviteResponseFromJSON,
  CreateWorldFriendInviteResponseToJSON,
  CreateWorldGamePackageCheckResponse,
  CreateWorldGamePackageCheckResponseFromJSON,
  CreateWorldGamePackageCheckResponseToJSON,
  CreateWorldGamePackagePublishRequest,
  CreateWorldGamePackagePublishRequestFromJSON,
  CreateWorldGamePackagePublishRequestToJSON,
  CreateWorldGamePackagePublishResponse,
  CreateWorldGamePackagePublishResponseFromJSON,
  CreateWorldGamePackagePublishResponseToJSON,
  CreateWorldGamePackageRequest,
  CreateWorldGamePackageRequestFromJSON,
  CreateWorldGamePackageRequestToJSON,
  CreateWorldGamePackageResponse,
  CreateWorldGamePackageResponseFromJSON,
  CreateWorldGamePackageResponseToJSON,
  CreateWorldGamePackageRestoreResponse,
  CreateWorldGamePackageRestoreResponseFromJSON,
  CreateWorldGamePackageRestoreResponseToJSON,
  CreateWorldGamePackageUnpublishResponse,
  CreateWorldGamePackageUnpublishResponseFromJSON,
  CreateWorldGamePackageUnpublishResponseToJSON,
  CreateWorldGamePackageVersionSubmitResponse,
  CreateWorldGamePackageVersionSubmitResponseFromJSON,
  CreateWorldGamePackageVersionSubmitResponseToJSON,
  CreateWorldGameRatingRequest,
  CreateWorldGameRatingRequestFromJSON,
  CreateWorldGameRatingRequestToJSON,
  CreateWorldGameRatingResponse,
  CreateWorldGameRatingResponseFromJSON,
  CreateWorldGameRatingResponseToJSON,
  CreateWorldGameReportRequest,
  CreateWorldGameReportRequestFromJSON,
  CreateWorldGameReportRequestToJSON,
  CreateWorldGameReportResponse,
  CreateWorldGameReportResponseFromJSON,
  CreateWorldGameReportResponseToJSON,
  CreateWorldGameStoreCheckoutResponse,
  CreateWorldGameStoreCheckoutResponseFromJSON,
  CreateWorldGameStoreCheckoutResponseToJSON,
  CreateWorldGrailMatchRequest,
  CreateWorldGrailMatchRequestFromJSON,
  CreateWorldGrailMatchRequestToJSON,
  CreateWorldGrailMatchResponse,
  CreateWorldGrailMatchResponseFromJSON,
  CreateWorldGrailMatchResponseToJSON,
  CreateWorldHallLoanRequest,
  CreateWorldHallLoanRequestFromJSON,
  CreateWorldHallLoanRequestToJSON,
  CreateWorldHallLoanResponse,
  CreateWorldHallLoanResponseFromJSON,
  CreateWorldHallLoanResponseToJSON,
  CreateWorldHomeAskRequest,
  CreateWorldHomeAskRequestFromJSON,
  CreateWorldHomeAskRequestToJSON,
  CreateWorldHomeAskResponse,
  CreateWorldHomeAskResponseFromJSON,
  CreateWorldHomeAskResponseToJSON,
  CreateWorldHomeGuestbookReportRequest,
  CreateWorldHomeGuestbookReportRequestFromJSON,
  CreateWorldHomeGuestbookReportRequestToJSON,
  CreateWorldHomeGuestbookResponse,
  CreateWorldHomeGuestbookResponseFromJSON,
  CreateWorldHomeGuestbookResponseToJSON,
  CreateWorldInteractiveAssetRequest,
  CreateWorldInteractiveAssetRequestFromJSON,
  CreateWorldInteractiveAssetRequestToJSON,
  CreateWorldInteractiveAssetResponse,
  CreateWorldInteractiveAssetResponseFromJSON,
  CreateWorldInteractiveAssetResponseToJSON,
  CreateWorldInteractiveDesignCheckResponse,
  CreateWorldInteractiveDesignCheckResponseFromJSON,
  CreateWorldInteractiveDesignCheckResponseToJSON,
  CreateWorldInteractiveDesignPreviewResponse,
  CreateWorldInteractiveDesignPreviewResponseFromJSON,
  CreateWorldInteractiveDesignPreviewResponseToJSON,
  CreateWorldInteractiveDesignRequest,
  CreateWorldInteractiveDesignRequestFromJSON,
  CreateWorldInteractiveDesignRequestToJSON,
  CreateWorldInteractiveDesignSubmitResponse,
  CreateWorldInteractiveDesignSubmitResponseFromJSON,
  CreateWorldInteractiveDesignSubmitResponseToJSON,
  CreateWorldInteractiveResetRequest,
  CreateWorldInteractiveResetRequestFromJSON,
  CreateWorldInteractiveResetRequestToJSON,
  CreateWorldInteractiveResetResponse,
  CreateWorldInteractiveResetResponseFromJSON,
  CreateWorldInteractiveResetResponseToJSON,
  CreateWorldJobAppraisalAnswerRequest,
  CreateWorldJobAppraisalAnswerRequestFromJSON,
  CreateWorldJobAppraisalAnswerRequestToJSON,
  CreateWorldJobAppraisalAnswerResponse,
  CreateWorldJobAppraisalAnswerResponseFromJSON,
  CreateWorldJobAppraisalAnswerResponseToJSON,
  CreateWorldJobShiftClaimResponse,
  CreateWorldJobShiftClaimResponseFromJSON,
  CreateWorldJobShiftClaimResponseToJSON,
  CreateWorldJobShiftReleaseResponse,
  CreateWorldJobShiftReleaseResponseFromJSON,
  CreateWorldJobShiftReleaseResponseToJSON,
  CreateWorldMarketBuyRequest,
  CreateWorldMarketBuyRequestFromJSON,
  CreateWorldMarketBuyRequestToJSON,
  CreateWorldMarketBuyResponse,
  CreateWorldMarketBuyResponseFromJSON,
  CreateWorldMarketBuyResponseToJSON,
  CreateWorldMarketListingRequest,
  CreateWorldMarketListingRequestFromJSON,
  CreateWorldMarketListingRequestToJSON,
  CreateWorldMarketListingResponse,
  CreateWorldMarketListingResponseFromJSON,
  CreateWorldMarketListingResponseToJSON,
  CreateWorldMarketPlotRentResponse,
  CreateWorldMarketPlotRentResponseFromJSON,
  CreateWorldMarketPlotRentResponseToJSON,
  CreateWorldOutfitApplyResponse,
  CreateWorldOutfitApplyResponseFromJSON,
  CreateWorldOutfitApplyResponseToJSON,
  CreateWorldOutfitRequest,
  CreateWorldOutfitRequestFromJSON,
  CreateWorldOutfitRequestToJSON,
  CreateWorldOutfitResponse,
  CreateWorldOutfitResponseFromJSON,
  CreateWorldOutfitResponseToJSON,
  CreateWorldPartyChatRequest,
  CreateWorldPartyChatRequestFromJSON,
  CreateWorldPartyChatRequestToJSON,
  CreateWorldPartyInviteAcceptResponse,
  CreateWorldPartyInviteAcceptResponseFromJSON,
  CreateWorldPartyInviteAcceptResponseToJSON,
  CreateWorldPartyInviteResponse,
  CreateWorldPartyInviteResponseFromJSON,
  CreateWorldPartyInviteResponseToJSON,
  CreateWorldPartyKickResponse,
  CreateWorldPartyKickResponseFromJSON,
  CreateWorldPartyKickResponseToJSON,
  CreateWorldPartyLeaderResponse,
  CreateWorldPartyLeaderResponseFromJSON,
  CreateWorldPartyLeaderResponseToJSON,
  CreateWorldPartyLeaveResponse,
  CreateWorldPartyLeaveResponseFromJSON,
  CreateWorldPartyLeaveResponseToJSON,
  CreateWorldPartyWishlistRequest,
  CreateWorldPartyWishlistRequestFromJSON,
  CreateWorldPartyWishlistRequestToJSON,
  CreateWorldPartyWishlistResponse,
  CreateWorldPartyWishlistResponseFromJSON,
  CreateWorldPartyWishlistResponseToJSON,
  CreateWorldPlaceItemWantResponse,
  CreateWorldPlaceItemWantResponseFromJSON,
  CreateWorldPlaceItemWantResponseToJSON,
  CreateWorldPropertyPlotPhotoUploadUrlRequest,
  CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSON,
  CreateWorldPropertyPlotPhotoUploadUrlRequestToJSON,
  CreateWorldPropertyPlotPhotoUploadUrlResponse,
  CreateWorldPropertyPlotPhotoUploadUrlResponseFromJSON,
  CreateWorldPropertyPlotPhotoUploadUrlResponseToJSON,
  CreateWorldPropertyPlotShowroomRequest,
  CreateWorldPropertyPlotShowroomRequestFromJSON,
  CreateWorldPropertyPlotShowroomRequestToJSON,
  CreateWorldPropertyPlotShowroomResponse,
  CreateWorldPropertyPlotShowroomResponseFromJSON,
  CreateWorldPropertyPlotShowroomResponseToJSON,
  CreateWorldPropertyTrespassedRequest,
  CreateWorldPropertyTrespassedRequestFromJSON,
  CreateWorldPropertyTrespassedRequestToJSON,
  CreateWorldSpaceEventRequest,
  CreateWorldSpaceEventRequestFromJSON,
  CreateWorldSpaceEventRequestToJSON,
  CreateWorldSpaceEventResponse,
  CreateWorldSpaceEventResponseFromJSON,
  CreateWorldSpaceEventResponseToJSON,
  CreateWorldSpaceEventRsvpRequest,
  CreateWorldSpaceEventRsvpRequestFromJSON,
  CreateWorldSpaceEventRsvpRequestToJSON,
  CreateWorldSpaceEventRsvpResponse,
  CreateWorldSpaceEventRsvpResponseFromJSON,
  CreateWorldSpaceEventRsvpResponseToJSON,
  CreateWorldSpaceInviteResponse,
  CreateWorldSpaceInviteResponseFromJSON,
  CreateWorldSpaceInviteResponseToJSON,
  CreateWorldSpaceJoinResponse,
  CreateWorldSpaceJoinResponseFromJSON,
  CreateWorldSpaceJoinResponseToJSON,
  CreateWorldSpaceRequest,
  CreateWorldSpaceRequestFromJSON,
  CreateWorldSpaceRequestToJSON,
  CreateWorldSpaceRequestByUserIdRequest,
  CreateWorldSpaceRequestByUserIdRequestFromJSON,
  CreateWorldSpaceRequestByUserIdRequestToJSON,
  CreateWorldSpaceRequestByUserIdResponse,
  CreateWorldSpaceRequestByUserIdResponseFromJSON,
  CreateWorldSpaceRequestByUserIdResponseToJSON,
  CreateWorldSpaceResponse,
  CreateWorldSpaceResponseFromJSON,
  CreateWorldSpaceResponseToJSON,
  CreateWorldSpaceRoleRequest,
  CreateWorldSpaceRoleRequestFromJSON,
  CreateWorldSpaceRoleRequestToJSON,
  CreateWorldSpaceRoleResponse,
  CreateWorldSpaceRoleResponseFromJSON,
  CreateWorldSpaceRoleResponseToJSON,
  CreateWorldStaffApplicationDecideRequest,
  CreateWorldStaffApplicationDecideRequestFromJSON,
  CreateWorldStaffApplicationDecideRequestToJSON,
  CreateWorldStaffApplicationDecideResponse,
  CreateWorldStaffApplicationDecideResponseFromJSON,
  CreateWorldStaffApplicationDecideResponseToJSON,
  CreateWorldStaffAssignmentRateWorkerRequest,
  CreateWorldStaffAssignmentRateWorkerRequestFromJSON,
  CreateWorldStaffAssignmentRateWorkerRequestToJSON,
  CreateWorldStaffAssignmentRateWorkerResponse,
  CreateWorldStaffAssignmentRateWorkerResponseFromJSON,
  CreateWorldStaffAssignmentRateWorkerResponseToJSON,
  CreateWorldStaffPostingRequest,
  CreateWorldStaffPostingRequestFromJSON,
  CreateWorldStaffPostingRequestToJSON,
  CreateWorldStaffPostingStatusRequest,
  CreateWorldStaffPostingStatusRequestFromJSON,
  CreateWorldStaffPostingStatusRequestToJSON,
  CreateWorldStreetOwnedUpkeepPayRequest,
  CreateWorldStreetOwnedUpkeepPayRequestFromJSON,
  CreateWorldStreetOwnedUpkeepPayRequestToJSON,
  CreateWorldStreetOwnedUpkeepPayResponse,
  CreateWorldStreetOwnedUpkeepPayResponseFromJSON,
  CreateWorldStreetOwnedUpkeepPayResponseToJSON,
  CreateWorldVenueBookingCancelResponse,
  CreateWorldVenueBookingCancelResponseFromJSON,
  CreateWorldVenueBookingCancelResponseToJSON,
  CreateWorldWorkAssignmentRateEmployerRequest,
  CreateWorldWorkAssignmentRateEmployerRequestFromJSON,
  CreateWorldWorkAssignmentRateEmployerRequestToJSON,
  CreateWorldWorkPostingApplyResponse,
  CreateWorldWorkPostingApplyResponseFromJSON,
  CreateWorldWorkPostingApplyResponseToJSON,
  DeleteDaoProposalResponse,
  DeleteDaoProposalResponseFromJSON,
  DeleteDaoProposalResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DeleteShowroomResponse,
  DeleteShowroomResponseFromJSON,
  DeleteShowroomResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  DeleteSpatialSceneNodeRequest,
  DeleteSpatialSceneNodeRequestFromJSON,
  DeleteSpatialSceneNodeRequestToJSON,
  DeleteSpatialSceneNodeResponse,
  DeleteSpatialSceneNodeResponseFromJSON,
  DeleteSpatialSceneNodeResponseToJSON,
  DeleteSpatialSceneWarehouseStockRequest,
  DeleteSpatialSceneWarehouseStockRequestFromJSON,
  DeleteSpatialSceneWarehouseStockRequestToJSON,
  DeleteWorldBlockResponse,
  DeleteWorldBlockResponseFromJSON,
  DeleteWorldBlockResponseToJSON,
  DeleteWorldExperienceRequest,
  DeleteWorldExperienceRequestFromJSON,
  DeleteWorldExperienceRequestToJSON,
  DeleteWorldGamePackageResponse,
  DeleteWorldGamePackageResponseFromJSON,
  DeleteWorldGamePackageResponseToJSON,
  DeleteWorldHomeGuestbookResponse,
  DeleteWorldHomeGuestbookResponseFromJSON,
  DeleteWorldHomeGuestbookResponseToJSON,
  DeleteWorldInteractiveDesignResponse,
  DeleteWorldInteractiveDesignResponseFromJSON,
  DeleteWorldInteractiveDesignResponseToJSON,
  DeleteWorldJobShiftResponse,
  DeleteWorldJobShiftResponseFromJSON,
  DeleteWorldJobShiftResponseToJSON,
  DeleteWorldMarketListingResponse,
  DeleteWorldMarketListingResponseFromJSON,
  DeleteWorldMarketListingResponseToJSON,
  DeleteWorldOutfitResponse,
  DeleteWorldOutfitResponseFromJSON,
  DeleteWorldOutfitResponseToJSON,
  DeleteWorldPlaceBanResponse,
  DeleteWorldPlaceBanResponseFromJSON,
  DeleteWorldPlaceBanResponseToJSON,
  DeleteWorldPropertyPlotShowroomResponse,
  DeleteWorldPropertyPlotShowroomResponseFromJSON,
  DeleteWorldPropertyPlotShowroomResponseToJSON,
  DeleteWorldSpaceResponse,
  DeleteWorldSpaceResponseFromJSON,
  DeleteWorldSpaceResponseToJSON,
  EnabledRequest,
  EnabledRequestFromJSON,
  EnabledRequestToJSON,
  GetGameLeaderboardResponse,
  GetGameLeaderboardResponseFromJSON,
  GetGameLeaderboardResponseToJSON,
  GetShowroomBillingResponse,
  GetShowroomBillingResponseFromJSON,
  GetShowroomBillingResponseToJSON,
  GetShowroomCatalogResponse,
  GetShowroomCatalogResponseFromJSON,
  GetShowroomCatalogResponseToJSON,
  GetShowroomPlacementResponse,
  GetShowroomPlacementResponseFromJSON,
  GetShowroomPlacementResponseToJSON,
  GetShowroomResponse,
  GetShowroomResponseFromJSON,
  GetShowroomResponseToJSON,
  GetSpatialSceneAttentionResponse,
  GetSpatialSceneAttentionResponseFromJSON,
  GetSpatialSceneAttentionResponseToJSON,
  GetSpatialSceneWindowResponse,
  GetSpatialSceneWindowResponseFromJSON,
  GetSpatialSceneWindowResponseToJSON,
  GetSpatialShopNeighbourhoodResponse,
  GetSpatialShopNeighbourhoodResponseFromJSON,
  GetSpatialShopNeighbourhoodResponseToJSON,
  GetSpatialSpaceResponse,
  GetSpatialSpaceResponseFromJSON,
  GetSpatialSpaceResponseToJSON,
  GetSpatialStreetAdmissionResponse,
  GetSpatialStreetAdmissionResponseFromJSON,
  GetSpatialStreetAdmissionResponseToJSON,
  GetSpatialStreetDecorResponse,
  GetSpatialStreetDecorResponseFromJSON,
  GetSpatialStreetDecorResponseToJSON,
  GetWorldArcadeResponse,
  GetWorldArcadeResponseFromJSON,
  GetWorldArcadeResponseToJSON,
  GetWorldAttendantResponse,
  GetWorldAttendantResponseFromJSON,
  GetWorldAttendantResponseToJSON,
  GetWorldAuroraResponse,
  GetWorldAuroraResponseFromJSON,
  GetWorldAuroraResponseToJSON,
  GetWorldAvatarBasicResponse,
  GetWorldAvatarBasicResponseFromJSON,
  GetWorldAvatarBasicResponseToJSON,
  GetWorldAvatarIdentityResponse,
  GetWorldAvatarIdentityResponseFromJSON,
  GetWorldAvatarIdentityResponseToJSON,
  GetWorldAvatarLoadoutResponse,
  GetWorldAvatarLoadoutResponseFromJSON,
  GetWorldAvatarLoadoutResponseToJSON,
  GetWorldAvatarLookResponse,
  GetWorldAvatarLookResponseFromJSON,
  GetWorldAvatarLookResponseToJSON,
  GetWorldAvatarNftBadgeResponse,
  GetWorldAvatarNftBadgeResponseFromJSON,
  GetWorldAvatarNftBadgeResponseToJSON,
  GetWorldBillingRailResponse,
  GetWorldBillingRailResponseFromJSON,
  GetWorldBillingRailResponseToJSON,
  GetWorldCapabilityCatalogueResponse,
  GetWorldCapabilityCatalogueResponseFromJSON,
  GetWorldCapabilityCatalogueResponseToJSON,
  GetWorldCapabilityResponse,
  GetWorldCapabilityResponseFromJSON,
  GetWorldCapabilityResponseToJSON,
  GetWorldCapabilityWearResponse,
  GetWorldCapabilityWearResponseFromJSON,
  GetWorldCapabilityWearResponseToJSON,
  GetWorldChestResponse,
  GetWorldChestResponseFromJSON,
  GetWorldChestResponseToJSON,
  GetWorldCollectionCapabilityResponse,
  GetWorldCollectionCapabilityResponseFromJSON,
  GetWorldCollectionCapabilityResponseToJSON,
  GetWorldContestMineResponse,
  GetWorldContestMineResponseFromJSON,
  GetWorldContestMineResponseToJSON,
  GetWorldControlResponse,
  GetWorldControlResponseFromJSON,
  GetWorldControlResponseToJSON,
  GetWorldConventionExhibitResponse,
  GetWorldConventionExhibitResponseFromJSON,
  GetWorldConventionExhibitResponseToJSON,
  GetWorldConventionHallResponse,
  GetWorldConventionHallResponseFromJSON,
  GetWorldConventionHallResponseToJSON,
  GetWorldConventionManageResponse,
  GetWorldConventionManageResponseFromJSON,
  GetWorldConventionManageResponseToJSON,
  GetWorldConventionResponse,
  GetWorldConventionResponseFromJSON,
  GetWorldConventionResponseToJSON,
  GetWorldConventionStatusPageResponse,
  GetWorldConventionStatusPageResponseFromJSON,
  GetWorldConventionStatusPageResponseToJSON,
  GetWorldCosmBalanceResponse,
  GetWorldCosmBalanceResponseFromJSON,
  GetWorldCosmBalanceResponseToJSON,
  GetWorldCrewResponse,
  GetWorldCrewResponseFromJSON,
  GetWorldCrewResponseToJSON,
  GetWorldDmResponse,
  GetWorldDmResponseFromJSON,
  GetWorldDmResponseToJSON,
  GetWorldEmoteShowableResponse,
  GetWorldEmoteShowableResponseFromJSON,
  GetWorldEmoteShowableResponseToJSON,
  GetWorldFireflyResponse,
  GetWorldFireflyResponseFromJSON,
  GetWorldFireflyResponseToJSON,
  GetWorldFitStatResponse,
  GetWorldFitStatResponseFromJSON,
  GetWorldFitStatResponseToJSON,
  GetWorldFitValueResponse,
  GetWorldFitValueResponseFromJSON,
  GetWorldFitValueResponseToJSON,
  GetWorldGameLeaderboardResponse,
  GetWorldGameLeaderboardResponseFromJSON,
  GetWorldGameLeaderboardResponseToJSON,
  GetWorldGamePackageResponse,
  GetWorldGamePackageResponseFromJSON,
  GetWorldGamePackageResponseToJSON,
  GetWorldGamePackageStatResponse,
  GetWorldGamePackageStatResponseFromJSON,
  GetWorldGamePackageStatResponseToJSON,
  GetWorldGamePackageVersionResponse,
  GetWorldGamePackageVersionResponseFromJSON,
  GetWorldGamePackageVersionResponseToJSON,
  GetWorldGameResponse,
  GetWorldGameResponseFromJSON,
  GetWorldGameResponseToJSON,
  GetWorldGameTemplateResponse,
  GetWorldGameTemplateResponseFromJSON,
  GetWorldGameTemplateResponseToJSON,
  GetWorldHallLoanResponse,
  GetWorldHallLoanResponseFromJSON,
  GetWorldHallLoanResponseToJSON,
  GetWorldHallResponse,
  GetWorldHallResponseFromJSON,
  GetWorldHallResponseToJSON,
  GetWorldHomePlaceableResponse,
  GetWorldHomePlaceableResponseFromJSON,
  GetWorldHomePlaceableResponseToJSON,
  GetWorldHuntResponse,
  GetWorldHuntResponseFromJSON,
  GetWorldHuntResponseToJSON,
  GetWorldHuntScoreboardResponse,
  GetWorldHuntScoreboardResponseFromJSON,
  GetWorldHuntScoreboardResponseToJSON,
  GetWorldInteractiveDesignResponse,
  GetWorldInteractiveDesignResponseFromJSON,
  GetWorldInteractiveDesignResponseToJSON,
  GetWorldJobResponse,
  GetWorldJobResponseFromJSON,
  GetWorldJobResponseToJSON,
  GetWorldKiteResponse,
  GetWorldKiteResponseFromJSON,
  GetWorldKiteResponseToJSON,
  GetWorldLauncherResponse,
  GetWorldLauncherResponseFromJSON,
  GetWorldLauncherResponseToJSON,
  GetWorldManageLedgerResponse,
  GetWorldManageLedgerResponseFromJSON,
  GetWorldManageLedgerResponseToJSON,
  GetWorldManageOverviewResponse,
  GetWorldManageOverviewResponseFromJSON,
  GetWorldManageOverviewResponseToJSON,
  GetWorldManageVisitorResponse,
  GetWorldManageVisitorResponseFromJSON,
  GetWorldManageVisitorResponseToJSON,
  GetWorldMarketResponse,
  GetWorldMarketResponseFromJSON,
  GetWorldMarketResponseToJSON,
  GetWorldNeighbourhoodClaimResponse,
  GetWorldNeighbourhoodClaimResponseFromJSON,
  GetWorldNeighbourhoodClaimResponseToJSON,
  GetWorldPlaceBoardResponse,
  GetWorldPlaceBoardResponseFromJSON,
  GetWorldPlaceBoardResponseToJSON,
  GetWorldPlaceCollectionResponse,
  GetWorldPlaceCollectionResponseFromJSON,
  GetWorldPlaceCollectionResponseToJSON,
  GetWorldPlaceDropResponse,
  GetWorldPlaceDropResponseFromJSON,
  GetWorldPlaceDropResponseToJSON,
  GetWorldPlaceItemInterestResponse,
  GetWorldPlaceItemInterestResponseFromJSON,
  GetWorldPlaceItemInterestResponseToJSON,
  GetWorldPlaceLiveResponse,
  GetWorldPlaceLiveResponseFromJSON,
  GetWorldPlaceLiveResponseToJSON,
  GetWorldPlaceSellerResponse,
  GetWorldPlaceSellerResponseFromJSON,
  GetWorldPlaceSellerResponseToJSON,
  GetWorldPlaceShopPetResponse,
  GetWorldPlaceShopPetResponseFromJSON,
  GetWorldPlaceShopPetResponseToJSON,
  GetWorldPropertyPlotResponse,
  GetWorldPropertyPlotResponseFromJSON,
  GetWorldPropertyPlotResponseToJSON,
  GetWorldPropertyRentalResponse,
  GetWorldPropertyRentalResponseFromJSON,
  GetWorldPropertyRentalResponseToJSON,
  GetWorldRailResponse,
  GetWorldRailResponseFromJSON,
  GetWorldRailResponseToJSON,
  GetWorldSpaceCanHostResponse,
  GetWorldSpaceCanHostResponseFromJSON,
  GetWorldSpaceCanHostResponseToJSON,
  GetWorldSpaceResponse,
  GetWorldSpaceResponseFromJSON,
  GetWorldSpaceResponseToJSON,
  GetWorldStaffPostingResponse,
  GetWorldStaffPostingResponseFromJSON,
  GetWorldStaffPostingResponseToJSON,
  GetWorldStaffReputationResponse,
  GetWorldStaffReputationResponseFromJSON,
  GetWorldStaffReputationResponseToJSON,
  GetWorldStandResponse,
  GetWorldStandResponseFromJSON,
  GetWorldStandResponseToJSON,
  GetWorldStreetFundResponse,
  GetWorldStreetFundResponseFromJSON,
  GetWorldStreetFundResponseToJSON,
  GetWorldStreetOwnedResponse,
  GetWorldStreetOwnedResponseFromJSON,
  GetWorldStreetOwnedResponseToJSON,
  GetWorldStreetTrespassBarrierResponse,
  GetWorldStreetTrespassBarrierResponseFromJSON,
  GetWorldStreetTrespassBarrierResponseToJSON,
  GetWorldTrialLeaderboardResponse,
  GetWorldTrialLeaderboardResponseFromJSON,
  GetWorldTrialLeaderboardResponseToJSON,
  GetWorldTrialMineResponse,
  GetWorldTrialMineResponseFromJSON,
  GetWorldTrialMineResponseToJSON,
  GetWorldVenueQuoteResponse,
  GetWorldVenueQuoteResponseFromJSON,
  GetWorldVenueQuoteResponseToJSON,
  GetWorldWalletResponse,
  GetWorldWalletResponseFromJSON,
  GetWorldWalletResponseToJSON,
  GetWorldWishResponse,
  GetWorldWishResponseFromJSON,
  GetWorldWishResponseToJSON,
  GetWorldWorkEarningResponse,
  GetWorldWorkEarningResponseFromJSON,
  GetWorldWorkEarningResponseToJSON,
  GetWorldWorkMineResponse,
  GetWorldWorkMineResponseFromJSON,
  GetWorldWorkMineResponseToJSON,
  ListCosmCosmeticsResponse,
  ListCosmCosmeticsResponseFromJSON,
  ListCosmCosmeticsResponseToJSON,
  ListGameCouponsResponse,
  ListGameCouponsResponseFromJSON,
  ListGameCouponsResponseToJSON,
  ListJobShiftsResponse,
  ListJobShiftsResponseFromJSON,
  ListJobShiftsResponseToJSON,
  ListShowroomItemSearchResponse,
  ListShowroomItemSearchResponseFromJSON,
  ListShowroomItemSearchResponseToJSON,
  ListShowroomsResponse,
  ListShowroomsResponseFromJSON,
  ListShowroomsResponseToJSON,
  ListSpatialLeasesResponse,
  ListSpatialLeasesResponseFromJSON,
  ListSpatialLeasesResponseToJSON,
  ListSpatialSceneGrantsResponse,
  ListSpatialSceneGrantsResponseFromJSON,
  ListSpatialSceneGrantsResponseToJSON,
  ListSpatialSceneWarehouseUnplacedResponse,
  ListSpatialSceneWarehouseUnplacedResponseFromJSON,
  ListSpatialSceneWarehouseUnplacedResponseToJSON,
  ListSpatialSharedWithMeResponse,
  ListSpatialSharedWithMeResponseFromJSON,
  ListSpatialSharedWithMeResponseToJSON,
  ListStallMineResponse,
  ListStallMineResponseFromJSON,
  ListStallMineResponseToJSON,
  ListWorldAttendantUsageResponse,
  ListWorldAttendantUsageResponseFromJSON,
  ListWorldAttendantUsageResponseToJSON,
  ListWorldAvatarClosetResponse,
  ListWorldAvatarClosetResponseFromJSON,
  ListWorldAvatarClosetResponseToJSON,
  ListWorldAvatarStockResponse,
  ListWorldAvatarStockResponseFromJSON,
  ListWorldAvatarStockResponseToJSON,
  ListWorldAvatarWearablesResponse,
  ListWorldAvatarWearablesResponseFromJSON,
  ListWorldAvatarWearablesResponseToJSON,
  ListWorldBestDressedResponse,
  ListWorldBestDressedResponseFromJSON,
  ListWorldBestDressedResponseToJSON,
  ListWorldCapabilityDeclarationsResponse,
  ListWorldCapabilityDeclarationsResponseFromJSON,
  ListWorldCapabilityDeclarationsResponseToJSON,
  ListWorldContestStandingsResponse,
  ListWorldContestStandingsResponseFromJSON,
  ListWorldContestStandingsResponseToJSON,
  ListWorldContestsResponse,
  ListWorldContestsResponseFromJSON,
  ListWorldContestsResponseToJSON,
  ListWorldConventionExhibitorsResponse,
  ListWorldConventionExhibitorsResponseFromJSON,
  ListWorldConventionExhibitorsResponseToJSON,
  ListWorldConventionMessagesResponse,
  ListWorldConventionMessagesResponseFromJSON,
  ListWorldConventionMessagesResponseToJSON,
  ListWorldConventionMineResponse,
  ListWorldConventionMineResponseFromJSON,
  ListWorldConventionMineResponseToJSON,
  ListWorldConventionsResponse,
  ListWorldConventionsResponseFromJSON,
  ListWorldConventionsResponseToJSON,
  ListWorldCosmDesignsResponse,
  ListWorldCosmDesignsResponseFromJSON,
  ListWorldCosmDesignsResponseToJSON,
  ListWorldCosmInventoryResponse,
  ListWorldCosmInventoryResponseFromJSON,
  ListWorldCosmInventoryResponseToJSON,
  ListWorldDecorCatalogueResponse,
  ListWorldDecorCatalogueResponseFromJSON,
  ListWorldDecorCatalogueResponseToJSON,
  ListWorldDecorDesignsResponse,
  ListWorldDecorDesignsResponseFromJSON,
  ListWorldDecorDesignsResponseToJSON,
  ListWorldDecorInventoryResponse,
  ListWorldDecorInventoryResponseFromJSON,
  ListWorldDecorInventoryResponseToJSON,
  ListWorldDecorMarketResponse,
  ListWorldDecorMarketResponseFromJSON,
  ListWorldDecorMarketResponseToJSON,
  ListWorldDecorMineResponse,
  ListWorldDecorMineResponseFromJSON,
  ListWorldDecorMineResponseToJSON,
  ListWorldDecorStreetsResponse,
  ListWorldDecorStreetsResponseFromJSON,
  ListWorldDecorStreetsResponseToJSON,
  ListWorldDmsResponse,
  ListWorldDmsResponseFromJSON,
  ListWorldDmsResponseToJSON,
  ListWorldFollowingRoomsResponse,
  ListWorldFollowingRoomsResponseFromJSON,
  ListWorldFollowingRoomsResponseToJSON,
  ListWorldFollowsResponse,
  ListWorldFollowsResponseFromJSON,
  ListWorldFollowsResponseToJSON,
  ListWorldFriendsResponse,
  ListWorldFriendsResponseFromJSON,
  ListWorldFriendsResponseToJSON,
  ListWorldGamePackageReceiptsResponse,
  ListWorldGamePackageReceiptsResponseFromJSON,
  ListWorldGamePackageReceiptsResponseToJSON,
  ListWorldGamePackagesResponse,
  ListWorldGamePackagesResponseFromJSON,
  ListWorldGamePackagesResponseToJSON,
  ListWorldGameRewardsResponse,
  ListWorldGameRewardsResponseFromJSON,
  ListWorldGameRewardsResponseToJSON,
  ListWorldGamesResponse,
  ListWorldGamesResponseFromJSON,
  ListWorldGamesResponseToJSON,
  ListWorldHomeBuildingResponse,
  ListWorldHomeBuildingResponseFromJSON,
  ListWorldHomeBuildingResponseToJSON,
  ListWorldInteractiveCatalogueResponse,
  ListWorldInteractiveCatalogueResponseFromJSON,
  ListWorldInteractiveCatalogueResponseToJSON,
  ListWorldInteractiveDesignsResponse,
  ListWorldInteractiveDesignsResponseFromJSON,
  ListWorldInteractiveDesignsResponseToJSON,
  ListWorldJobBoardResponse,
  ListWorldJobBoardResponseFromJSON,
  ListWorldJobBoardResponseToJSON,
  ListWorldMarketResponse,
  ListWorldMarketResponseFromJSON,
  ListWorldMarketResponseToJSON,
  ListWorldMarketStreetSignsResponse,
  ListWorldMarketStreetSignsResponseFromJSON,
  ListWorldMarketStreetSignsResponseToJSON,
  ListWorldOutfitsResponse,
  ListWorldOutfitsResponseFromJSON,
  ListWorldOutfitsResponseToJSON,
  ListWorldPlaceBansResponse,
  ListWorldPlaceBansResponseFromJSON,
  ListWorldPlaceBansResponseToJSON,
  ListWorldPlaceBundlesResponse,
  ListWorldPlaceBundlesResponseFromJSON,
  ListWorldPlaceBundlesResponseToJSON,
  ListWorldPlaceCollectionsResponse,
  ListWorldPlaceCollectionsResponseFromJSON,
  ListWorldPlaceCollectionsResponseToJSON,
  ListWorldPlaceOffersResponse,
  ListWorldPlaceOffersResponseFromJSON,
  ListWorldPlaceOffersResponseToJSON,
  ListWorldPlaceRadarResponse,
  ListWorldPlaceRadarResponseFromJSON,
  ListWorldPlaceRadarResponseToJSON,
  ListWorldPlaceTradeTablesResponse,
  ListWorldPlaceTradeTablesResponseFromJSON,
  ListWorldPlaceTradeTablesResponseToJSON,
  ListWorldPlaceTradesResponse,
  ListWorldPlaceTradesResponseFromJSON,
  ListWorldPlaceTradesResponseToJSON,
  ListWorldPromotedResponse,
  ListWorldPromotedResponseFromJSON,
  ListWorldPromotedResponseToJSON,
  ListWorldPropertyPlotsResponse,
  ListWorldPropertyPlotsResponseFromJSON,
  ListWorldPropertyPlotsResponseToJSON,
  ListWorldPropertyRentalsResponse,
  ListWorldPropertyRentalsResponseFromJSON,
  ListWorldPropertyRentalsResponseToJSON,
  ListWorldPropertyTrespassedResponse,
  ListWorldPropertyTrespassedResponseFromJSON,
  ListWorldPropertyTrespassedResponseToJSON,
  ListWorldProvenanceResponse,
  ListWorldProvenanceResponseFromJSON,
  ListWorldProvenanceResponseToJSON,
  ListWorldQuestsResponse,
  ListWorldQuestsResponseFromJSON,
  ListWorldQuestsResponseToJSON,
  ListWorldSpaceRequestsResponse,
  ListWorldSpaceRequestsResponseFromJSON,
  ListWorldSpaceRequestsResponseToJSON,
  ListWorldSpaceWhatsOnResponse,
  ListWorldSpaceWhatsOnResponseFromJSON,
  ListWorldSpaceWhatsOnResponseToJSON,
  ListWorldSpacesResponse,
  ListWorldSpacesResponseFromJSON,
  ListWorldSpacesResponseToJSON,
  ListWorldStaffApplicantsResponse,
  ListWorldStaffApplicantsResponseFromJSON,
  ListWorldStaffApplicantsResponseToJSON,
  ListWorldStaffPeopleResponse,
  ListWorldStaffPeopleResponseFromJSON,
  ListWorldStaffPeopleResponseToJSON,
  ListWorldStaffPlacesResponse,
  ListWorldStaffPlacesResponseFromJSON,
  ListWorldStaffPlacesResponseToJSON,
  ListWorldStaffPostingsResponse,
  ListWorldStaffPostingsResponseFromJSON,
  ListWorldStaffPostingsResponseToJSON,
  ListWorldStaffShiftsResponse,
  ListWorldStaffShiftsResponseFromJSON,
  ListWorldStaffShiftsResponseToJSON,
  ListWorldStreaksResponse,
  ListWorldStreaksResponseFromJSON,
  ListWorldStreaksResponseToJSON,
  ListWorldTradeMineResponse,
  ListWorldTradeMineResponseFromJSON,
  ListWorldTradeMineResponseToJSON,
  ListWorldTradeTableBinderResponse,
  ListWorldTradeTableBinderResponseFromJSON,
  ListWorldTradeTableBinderResponseToJSON,
  ListWorldTradeTableListingsResponse,
  ListWorldTradeTableListingsResponseFromJSON,
  ListWorldTradeTableListingsResponseToJSON,
  ListWorldVenuesResponse,
  ListWorldVenuesResponseFromJSON,
  ListWorldVenuesResponseToJSON,
  SpatialSceneResponse,
  SpatialSceneResponseFromJSON,
  SpatialSceneResponseToJSON,
  SpatialStreetAdmissionResponse,
  SpatialStreetAdmissionResponseFromJSON,
  SpatialStreetAdmissionResponseToJSON,
  SpatialStreetResponse,
  SpatialStreetResponseFromJSON,
  SpatialStreetResponseToJSON,
  UpdateBrandDropListingRequest,
  UpdateBrandDropListingRequestFromJSON,
  UpdateBrandDropListingRequestToJSON,
  UpdateShowroom2Request,
  UpdateShowroom2RequestFromJSON,
  UpdateShowroom2RequestToJSON,
  UpdateShowroom2Response,
  UpdateShowroom2ResponseFromJSON,
  UpdateShowroom2ResponseToJSON,
  UpdateShowroomRequest,
  UpdateShowroomRequestFromJSON,
  UpdateShowroomRequestToJSON,
  UpdateShowroomResponse,
  UpdateShowroomResponseFromJSON,
  UpdateShowroomResponseToJSON,
  UpdateSpatialSceneCosmeticResponse,
  UpdateSpatialSceneCosmeticResponseFromJSON,
  UpdateSpatialSceneCosmeticResponseToJSON,
  UpdateSpatialSceneNodeRequest,
  UpdateSpatialSceneNodeRequestFromJSON,
  UpdateSpatialSceneNodeRequestToJSON,
  UpdateSpatialSceneNodeResponse,
  UpdateSpatialSceneNodeResponseFromJSON,
  UpdateSpatialSceneNodeResponseToJSON,
  UpdateSpatialSceneSettingRequest,
  UpdateSpatialSceneSettingRequestFromJSON,
  UpdateSpatialSceneSettingRequestToJSON,
  UpdateSpatialSceneShopLayoutRequest,
  UpdateSpatialSceneShopLayoutRequestFromJSON,
  UpdateSpatialSceneShopLayoutRequestToJSON,
  UpdateSpatialSceneShopLayoutResponse,
  UpdateSpatialSceneShopLayoutResponseFromJSON,
  UpdateSpatialSceneShopLayoutResponseToJSON,
  UpdateSpatialSceneWindowResponse,
  UpdateSpatialSceneWindowResponseFromJSON,
  UpdateSpatialSceneWindowResponseToJSON,
  UpdateSpatialStreetOwnedRequest,
  UpdateSpatialStreetOwnedRequestFromJSON,
  UpdateSpatialStreetOwnedRequestToJSON,
  UpdateWorldAttendantRequest,
  UpdateWorldAttendantRequestFromJSON,
  UpdateWorldAttendantRequestToJSON,
  UpdateWorldAttendantResponse,
  UpdateWorldAttendantResponseFromJSON,
  UpdateWorldAttendantResponseToJSON,
  UpdateWorldAvatarIdentityRequest,
  UpdateWorldAvatarIdentityRequestFromJSON,
  UpdateWorldAvatarIdentityRequestToJSON,
  UpdateWorldAvatarIdentityResponse,
  UpdateWorldAvatarIdentityResponseFromJSON,
  UpdateWorldAvatarIdentityResponseToJSON,
  UpdateWorldAvatarLookRequest,
  UpdateWorldAvatarLookRequestFromJSON,
  UpdateWorldAvatarLookRequestToJSON,
  UpdateWorldAvatarLookResponse,
  UpdateWorldAvatarLookResponseFromJSON,
  UpdateWorldAvatarLookResponseToJSON,
  UpdateWorldCapabilityWearRequest,
  UpdateWorldCapabilityWearRequestFromJSON,
  UpdateWorldCapabilityWearRequestToJSON,
  UpdateWorldControlRequest,
  UpdateWorldControlRequestFromJSON,
  UpdateWorldControlRequestToJSON,
  UpdateWorldConventionHallRequest,
  UpdateWorldConventionHallRequestFromJSON,
  UpdateWorldConventionHallRequestToJSON,
  UpdateWorldConventionHallResponse,
  UpdateWorldConventionHallResponseFromJSON,
  UpdateWorldConventionHallResponseToJSON,
  UpdateWorldConventionMyBoothResponse,
  UpdateWorldConventionMyBoothResponseFromJSON,
  UpdateWorldConventionMyBoothResponseToJSON,
  UpdateWorldConventionStatusRequest,
  UpdateWorldConventionStatusRequestFromJSON,
  UpdateWorldConventionStatusRequestToJSON,
  UpdateWorldConventionStatusResponse,
  UpdateWorldConventionStatusResponseFromJSON,
  UpdateWorldConventionStatusResponseToJSON,
  UpdateWorldEmoteWheelRequest,
  UpdateWorldEmoteWheelRequestFromJSON,
  UpdateWorldEmoteWheelRequestToJSON,
  UpdateWorldEmoteWheelResponse,
  UpdateWorldEmoteWheelResponseFromJSON,
  UpdateWorldEmoteWheelResponseToJSON,
  UpdateWorldFitValueShareRequest,
  UpdateWorldFitValueShareRequestFromJSON,
  UpdateWorldFitValueShareRequestToJSON,
  UpdateWorldFitValueShareResponse,
  UpdateWorldFitValueShareResponseFromJSON,
  UpdateWorldFitValueShareResponseToJSON,
  UpdateWorldHomeBuilderRequest,
  UpdateWorldHomeBuilderRequestFromJSON,
  UpdateWorldHomeBuilderRequestToJSON,
  UpdateWorldHomeBuilderResponse,
  UpdateWorldHomeBuilderResponseFromJSON,
  UpdateWorldHomeBuilderResponseToJSON,
  UpdateWorldHomeLayoutRequest,
  UpdateWorldHomeLayoutRequestFromJSON,
  UpdateWorldHomeLayoutRequestToJSON,
  UpdateWorldHomeRequest,
  UpdateWorldHomeRequestFromJSON,
  UpdateWorldHomeRequestToJSON,
  UpdateWorldInteractiveDesignDraftRequest,
  UpdateWorldInteractiveDesignDraftRequestFromJSON,
  UpdateWorldInteractiveDesignDraftRequestToJSON,
  UpdateWorldInteractiveDesignDraftResponse,
  UpdateWorldInteractiveDesignDraftResponseFromJSON,
  UpdateWorldInteractiveDesignDraftResponseToJSON,
  UpdateWorldListingHoldersOnlyResponse,
  UpdateWorldListingHoldersOnlyResponseFromJSON,
  UpdateWorldListingHoldersOnlyResponseToJSON,
  UpdateWorldOutfitRequest,
  UpdateWorldOutfitRequestFromJSON,
  UpdateWorldOutfitRequestToJSON,
  UpdateWorldOutfitResponse,
  UpdateWorldOutfitResponseFromJSON,
  UpdateWorldOutfitResponseToJSON,
  UpdateWorldPetActiveRequest,
  UpdateWorldPetActiveRequestFromJSON,
  UpdateWorldPetActiveRequestToJSON,
  UpdateWorldPetActiveResponse,
  UpdateWorldPetActiveResponseFromJSON,
  UpdateWorldPetActiveResponseToJSON,
  UpdateWorldPropertyPlotPhotoRequest,
  UpdateWorldPropertyPlotPhotoRequestFromJSON,
  UpdateWorldPropertyPlotPhotoRequestToJSON,
  UpdateWorldPropertyPlotPhotoResponse,
  UpdateWorldPropertyPlotPhotoResponseFromJSON,
  UpdateWorldPropertyPlotPhotoResponseToJSON,
  UpdateWorldPropertyRentingRequest,
  UpdateWorldPropertyRentingRequestFromJSON,
  UpdateWorldPropertyRentingRequestToJSON,
  UpdateWorldPropertyRentingResponse,
  UpdateWorldPropertyRentingResponseFromJSON,
  UpdateWorldPropertyRentingResponseToJSON,
  UpdateWorldQuestPinRequest,
  UpdateWorldQuestPinRequestFromJSON,
  UpdateWorldQuestPinRequestToJSON,
  UpdateWorldQuestPinResponse,
  UpdateWorldQuestPinResponseFromJSON,
  UpdateWorldQuestPinResponseToJSON,
  UpdateWorldRoomHolderGateResponse,
  UpdateWorldRoomHolderGateResponseFromJSON,
  UpdateWorldRoomHolderGateResponseToJSON,
  UpdateWorldSpaceRequest,
  UpdateWorldSpaceRequestFromJSON,
  UpdateWorldSpaceRequestToJSON,
  UpdateWorldSpaceResponse,
  UpdateWorldSpaceResponseFromJSON,
  UpdateWorldSpaceResponseToJSON,
  UpdateWorldStallBookingBoothResponse,
  UpdateWorldStallBookingBoothResponseFromJSON,
  UpdateWorldStallBookingBoothResponseToJSON,
  UpdateWorldStreetOwnedThemeRequest,
  UpdateWorldStreetOwnedThemeRequestFromJSON,
  UpdateWorldStreetOwnedThemeRequestToJSON,
  UpdateWorldStreetOwnedThemeResponse,
  UpdateWorldStreetOwnedThemeResponseFromJSON,
  UpdateWorldStreetOwnedThemeResponseToJSON,
  UserIdRequest,
  UserIdRequestFromJSON,
  UserIdRequestToJSON,
  WorldHomeResponse,
  WorldHomeResponseFromJSON,
  WorldHomeResponseToJSON,
  WorldResponse,
  WorldResponseFromJSON,
  WorldResponseToJSON,
  WorldStaffPostingResponse,
  WorldStaffPostingResponseFromJSON,
  WorldStaffPostingResponseToJSON,
} from '../models/index.ts';

export interface CreateGamePackBreakPickOperationRequest {
  id: string;
  createGamePackBreakPickRequest?: CreateGamePackBreakPickRequest;
}

export interface CreateShowroomOperationRequest {
  createShowroomRequest: CreateShowroomRequest;
  storefrontId?: string;
}

export interface CreateShowroomPlacementOperationRequest {
  id: string;
  createShowroomPlacementRequest: CreateShowroomPlacementRequest;
  storefrontId?: string;
}

export interface CreateSpatialInviteAcceptRequest {
  createOrderPackScanRequest: CreateOrderPackScanRequest;
}

export interface CreateSpatialPropertyLeaseWithdrawRequest {
  id: string;
}

export interface CreateSpatialSceneOperationRequest {
  createSpatialSceneRequest: CreateSpatialSceneRequest;
}

export interface CreateSpatialSceneGrantOperationRequest {
  id: string;
  createSpatialSceneGrantRequest: CreateSpatialSceneGrantRequest;
}

export interface CreateSpatialSceneInviteOperationRequest {
  id: string;
  createSpatialSceneInviteRequest?: CreateSpatialSceneInviteRequest;
}

export interface CreateSpatialSceneNodeOperationRequest {
  id: string;
  createSpatialSceneNodeRequest: CreateSpatialSceneNodeRequest;
}

export interface CreateSpatialScenePlaceRequest {
  id: string;
}

export interface CreateSpatialSceneRenameOperationRequest {
  id: string;
  createSpatialSceneRenameRequest: CreateSpatialSceneRenameRequest;
}

export interface CreateSpatialSceneShopPlaceOperationRequest {
  id: string;
  createSpatialSceneShopPlaceRequest: CreateSpatialSceneShopPlaceRequest;
}

export interface CreateSpatialSceneUnpinRequest {
  id: string;
}

export interface CreateSpatialSceneVisibilityOperationRequest {
  id: string;
  createSpatialSceneVisibilityRequest: CreateSpatialSceneVisibilityRequest;
}

export interface CreateSpatialSceneWarehouseStockOperationRequest {
  id: string;
  createSpatialSceneWarehouseStockRequest: CreateSpatialSceneWarehouseStockRequest;
}

export interface CreateSpatialStreetAdmissionAcceptRequest {
  id: string;
}

export interface CreateSpatialStreetAdmissionDeclineRequest {
  id: string;
}

export interface CreateSpatialStreetAdmissionWithdrawRequest {
  id: string;
}

export interface CreateSpatialStreetApplyRequest {
  slug: string;
}

export interface CreateSpatialStreetInviteOperationRequest {
  slug: string;
  createSpatialStreetInviteRequest: CreateSpatialStreetInviteRequest;
}

export interface CreateWorldAttendantTestChatOperationRequest {
  createWorldAttendantTestChatRequest: CreateWorldAttendantTestChatRequest;
}

export interface CreateWorldAvatarEquipOperationRequest {
  createWorldAvatarEquipRequest: CreateWorldAvatarEquipRequest;
}

export interface CreateWorldAvatarUnequipOperationRequest {
  createWorldAvatarUnequipRequest: CreateWorldAvatarUnequipRequest;
}

export interface CreateWorldAvatarWearableOperationRequest {
  createWorldAvatarWearableRequest?: CreateWorldAvatarWearableRequest;
}

export interface CreateWorldContestEntrySettlePaymentRequest {
  id: string;
}

export interface CreateWorldContestJoinRequest {
  id: string;
}

export interface CreateWorldConventionOperationRequest {
  createWorldConventionRequest?: CreateWorldConventionRequest;
}

export interface CreateWorldConventionAcceptOperationRequest {
  id: string;
  createWorldConventionAcceptRequest?: CreateWorldConventionAcceptRequest;
}

export interface CreateWorldConventionApplyRequest {
  id: string;
}

export interface CreateWorldConventionBoothApplyOperationRequest {
  id: string;
  createWorldConventionBoothApplyRequest?: CreateWorldConventionBoothApplyRequest;
}

export interface CreateWorldConventionBoothFeeOperationRequest {
  id: string;
  createWorldConventionBoothFeeRequest?: CreateWorldConventionBoothFeeRequest;
}

export interface CreateWorldConventionCheckInOperationRequest {
  id: string;
  createWorldConventionCheckInRequest?: CreateWorldConventionCheckInRequest;
}

export interface CreateWorldConventionFullOperationRequest {
  createWorldConventionFullRequest?: CreateWorldConventionFullRequest;
}

export interface CreateWorldConventionInviteRequest {
  id: string;
  createWorldConventionPaidRequest?: CreateWorldConventionPaidRequest;
}

export interface CreateWorldConventionMessageOperationRequest {
  id: string;
  createWorldConventionMessageRequest?: CreateWorldConventionMessageRequest;
}

export interface CreateWorldConventionPaidOperationRequest {
  id: string;
  createWorldConventionPaidRequest?: CreateWorldConventionPaidRequest;
}

export interface CreateWorldConventionSellerAssignOperationRequest {
  id: string;
  createWorldConventionSellerAssignRequest?: CreateWorldConventionSellerAssignRequest;
}

export interface CreateWorldConventionSellerDecideOperationRequest {
  id: string;
  createWorldConventionSellerDecideRequest?: CreateWorldConventionSellerDecideRequest;
}

export interface CreateWorldConventionWithdrawOperationRequest {
  id: string;
  createWorldConventionWithdrawRequest?: CreateWorldConventionWithdrawRequest;
}

export interface CreateWorldCrewOperationRequest {
  createWorldCrewRequest: CreateWorldCrewRequest;
}

export interface CreateWorldCrewChatOperationRequest {
  createWorldCrewChatRequest: CreateWorldCrewChatRequest;
}

export interface CreateWorldCrewJoinOperationRequest {
  createWorldCrewJoinRequest: CreateWorldCrewJoinRequest;
}

export interface CreateWorldDecorDesignOperationRequest {
  createWorldDecorDesignRequest?: CreateWorldDecorDesignRequest;
}

export interface CreateWorldDecorDesignSubmitRequest {
  id: string;
}

export interface CreateWorldDecorRetractOperationRequest {
  createWorldDecorRetractRequest?: CreateWorldDecorRetractRequest;
}

export interface CreateWorldDmRequest {
  userId: string;
  createWorldCrewChatRequest: CreateWorldCrewChatRequest;
}

export interface CreateWorldFollowRequest {
  userId: string;
}

export interface CreateWorldFriendInviteOperationRequest {
  userId: string;
  createWorldFriendInviteRequest: CreateWorldFriendInviteRequest;
}

export interface CreateWorldGamePackageOperationRequest {
  createWorldGamePackageRequest?: CreateWorldGamePackageRequest;
}

export interface CreateWorldGamePackageCheckRequest {
  createTcgCreatorGameRequest?: CreateTcgCreatorGameRequest;
}

export interface CreateWorldGamePackagePublishOperationRequest {
  id: string;
  createWorldGamePackagePublishRequest?: CreateWorldGamePackagePublishRequest;
}

export interface CreateWorldGamePackageRestoreRequest {
  id: string;
}

export interface CreateWorldGamePackageUnpublishRequest {
  id: string;
}

export interface CreateWorldGamePackageVersionSubmitRequest {
  id: string;
  semver: string;
}

export interface CreateWorldGameRatingOperationRequest {
  id: string;
  createWorldGameRatingRequest?: CreateWorldGameRatingRequest;
}

export interface CreateWorldGameReportOperationRequest {
  id: string;
  createWorldGameReportRequest?: CreateWorldGameReportRequest;
}

export interface CreateWorldGameStoreCheckoutRequest {
  id: string;
  item: string;
}

export interface CreateWorldGrailMatchOperationRequest {
  createWorldGrailMatchRequest?: CreateWorldGrailMatchRequest;
}

export interface CreateWorldHallLoanOperationRequest {
  createWorldHallLoanRequest?: CreateWorldHallLoanRequest;
}

export interface CreateWorldHomeAskOperationRequest {
  slug: string;
  createWorldHomeAskRequest?: CreateWorldHomeAskRequest;
}

export interface CreateWorldHomeGuestbookRequest {
  slug: string;
  bodyRequest?: BodyRequest;
}

export interface CreateWorldHomeGuestbookReportOperationRequest {
  slug: string;
  id: string;
  createWorldHomeGuestbookReportRequest?: CreateWorldHomeGuestbookReportRequest;
}

export interface CreateWorldInteractiveAssetOperationRequest {
  createWorldInteractiveAssetRequest?: CreateWorldInteractiveAssetRequest;
}

export interface CreateWorldInteractiveDesignOperationRequest {
  createWorldInteractiveDesignRequest?: CreateWorldInteractiveDesignRequest;
}

export interface CreateWorldInteractiveDesignCheckRequest {
  id: string;
}

export interface CreateWorldInteractiveDesignPreviewRequest {
  id: string;
}

export interface CreateWorldInteractiveDesignSubmitRequest {
  id: string;
}

export interface CreateWorldInteractiveResetOperationRequest {
  createWorldInteractiveResetRequest?: CreateWorldInteractiveResetRequest;
}

export interface CreateWorldJobAppraisalAnswerOperationRequest {
  id: string;
  createWorldJobAppraisalAnswerRequest: CreateWorldJobAppraisalAnswerRequest;
}

export interface CreateWorldJobShiftClaimRequest {
  id: string;
}

export interface CreateWorldJobShiftReleaseRequest {
  id: string;
}

export interface CreateWorldMarketBuyOperationRequest {
  kind: string;
  id: string;
  createWorldMarketBuyRequest?: CreateWorldMarketBuyRequest;
}

export interface CreateWorldMarketListingOperationRequest {
  createWorldMarketListingRequest: CreateWorldMarketListingRequest;
}

export interface CreateWorldMarketPlotRentRequest {
  id: string;
  createWorldMarketBuyRequest?: CreateWorldMarketBuyRequest;
}

export interface CreateWorldOutfitOperationRequest {
  createWorldOutfitRequest: CreateWorldOutfitRequest;
}

export interface CreateWorldOutfitApplyRequest {
  id: string;
}

export interface CreateWorldPartyChatOperationRequest {
  id: string;
  createWorldPartyChatRequest?: CreateWorldPartyChatRequest;
}

export interface CreateWorldPartyInviteRequest {
  id: string;
  userIdRequest?: UserIdRequest;
}

export interface CreateWorldPartyInviteAcceptRequest {
  inviteId: string;
}

export interface CreateWorldPartyInviteDeclineRequest {
  inviteId: string;
}

export interface CreateWorldPartyKickRequest {
  id: string;
  userIdRequest?: UserIdRequest;
}

export interface CreateWorldPartyLeaderRequest {
  id: string;
  userIdRequest?: UserIdRequest;
}

export interface CreateWorldPartyLeaveRequest {
  id: string;
}

export interface CreateWorldPartyWishlistOperationRequest {
  id: string;
  createWorldPartyWishlistRequest?: CreateWorldPartyWishlistRequest;
}

export interface CreateWorldPartyWishlistVoteRequest {
  id: string;
  listingId: string;
}

export interface CreateWorldPlaceItemWantRequest {
  slug: string;
  itemId: string;
}

export interface CreateWorldPropertyPlotPhotoUploadUrlOperationRequest {
  plotId: string;
  createWorldPropertyPlotPhotoUploadUrlRequest: CreateWorldPropertyPlotPhotoUploadUrlRequest;
}

export interface CreateWorldPropertyPlotShowroomOperationRequest {
  plotId: string;
  createWorldPropertyPlotShowroomRequest: CreateWorldPropertyPlotShowroomRequest;
}

export interface CreateWorldPropertyTrespassedOperationRequest {
  createWorldPropertyTrespassedRequest: CreateWorldPropertyTrespassedRequest;
}

export interface CreateWorldSpaceOperationRequest {
  createWorldSpaceRequest: CreateWorldSpaceRequest;
}

export interface CreateWorldSpaceEventOperationRequest {
  slug: string;
  createWorldSpaceEventRequest: CreateWorldSpaceEventRequest;
}

export interface CreateWorldSpaceEventRsvpOperationRequest {
  slug: string;
  id: string;
  createWorldSpaceEventRsvpRequest: CreateWorldSpaceEventRsvpRequest;
}

export interface CreateWorldSpaceInviteRequest {
  slug: string;
  userIdRequest: UserIdRequest;
}

export interface CreateWorldSpaceJoinRequest {
  slug: string;
}

export interface CreateWorldSpaceLeaveRequest {
  slug: string;
}

export interface CreateWorldSpaceRequestByUserIdOperationRequest {
  slug: string;
  userId: string;
  createWorldSpaceRequestByUserIdRequest: CreateWorldSpaceRequestByUserIdRequest;
}

export interface CreateWorldSpaceRoleOperationRequest {
  slug: string;
  createWorldSpaceRoleRequest: CreateWorldSpaceRoleRequest;
}

export interface CreateWorldStaffApplicationDecideOperationRequest {
  id: string;
  createWorldStaffApplicationDecideRequest: CreateWorldStaffApplicationDecideRequest;
}

export interface CreateWorldStaffAssignmentRateWorkerOperationRequest {
  id: string;
  createWorldStaffAssignmentRateWorkerRequest: CreateWorldStaffAssignmentRateWorkerRequest;
}

export interface CreateWorldStaffPostingOperationRequest {
  createWorldStaffPostingRequest: CreateWorldStaffPostingRequest;
}

export interface CreateWorldStaffPostingStatusOperationRequest {
  id: string;
  createWorldStaffPostingStatusRequest: CreateWorldStaffPostingStatusRequest;
}

export interface CreateWorldStreetOwnedUpkeepPayOperationRequest {
  id: string;
  createWorldStreetOwnedUpkeepPayRequest: CreateWorldStreetOwnedUpkeepPayRequest;
}

export interface CreateWorldVenueBookingCancelRequest {
  id: string;
}

export interface CreateWorldWorkAssignmentRateEmployerOperationRequest {
  id: string;
  createWorldWorkAssignmentRateEmployerRequest: CreateWorldWorkAssignmentRateEmployerRequest;
}

export interface CreateWorldWorkPostingApplyRequest {
  id: string;
  createVideoRequestDeclineRequest?: CreateVideoRequestDeclineRequest;
}

export interface DeleteShowroomRequest {
  id: string;
  storefrontId?: string;
}

export interface DeleteShowroomPlacementRequest {
  id: string;
  plotId: string;
  storefrontId?: string;
}

export interface DeleteSpatialSceneGrantRequest {
  id: string;
  grantId: string;
}

export interface DeleteSpatialSceneNodeOperationRequest {
  id: string;
  deleteSpatialSceneNodeRequest: DeleteSpatialSceneNodeRequest;
}

export interface DeleteSpatialSceneWarehouseStockOperationRequest {
  id: string;
  deleteSpatialSceneWarehouseStockRequest: DeleteSpatialSceneWarehouseStockRequest;
}

export interface DeleteSpatialStreetRequestRequest {
  id: string;
}

export interface DeleteWorldBlockRequest {
  id: string;
}

export interface DeleteWorldCollectionCapabilityRequest {
  chain: string;
  contract: string;
}

export interface DeleteWorldFollowRequest {
  userId: string;
}

export interface DeleteWorldGamePackageRequest {
  id: string;
  deleteWorldExperienceRequest?: DeleteWorldExperienceRequest;
}

export interface DeleteWorldHallLoanRequest {
  id: string;
}

export interface DeleteWorldHomeGuestbookRequest {
  slug: string;
  id: string;
}

export interface DeleteWorldInteractiveDesignRequest {
  id: string;
}

export interface DeleteWorldJobShiftRequest {
  id: string;
}

export interface DeleteWorldMarketListingRequest {
  kind: string;
  id: string;
  mode: string;
}

export interface DeleteWorldOutfitRequest {
  id: string;
}

export interface DeleteWorldPartyWishlistRequest {
  id: string;
  listingId: string;
}

export interface DeleteWorldPlaceBanRequest {
  slug: string;
  userId: string;
}

export interface DeleteWorldPropertyPlotShowroomRequest {
  plotId: string;
}

export interface DeleteWorldPropertyTrespassedRequest {
  userId: string;
  place: string;
}

export interface DeleteWorldSpaceRequest {
  slug: string;
}

export interface DeleteWorldSpaceEventRequest {
  slug: string;
  id: string;
}

export interface DeleteWorldStaffAssignmentRequest {
  id: string;
}

export interface GetShowroomRequest {
  storefrontId?: string;
}

export interface GetShowroomBillingRequest {
  id: string;
  storefrontId?: string;
}

export interface GetShowroomByIdRequest {
  id: string;
  storefrontId?: string;
}

export interface GetShowroomPlacementRequest {
  id: string;
  storefrontId?: string;
}

export interface GetSpatialSceneAttentionRequest {
  sceneId: string;
}

export interface GetSpatialSceneWindowRequest {
  id: string;
}

export interface GetSpatialStreetDecorRequest {
  slug: string;
}

export interface GetWorldAvatarLoadoutByUserIdRequest {
  userId: string;
}

export interface GetWorldCollectionCapabilityRequest {
  chain: string;
  contract: string;
}

export interface GetWorldConventionRequest {
  id: string;
}

export interface GetWorldConventionExhibitRequest {
  id: string;
}

export interface GetWorldConventionHallRequest {
  id: string;
}

export interface GetWorldConventionManageRequest {
  id: string;
}

export interface GetWorldConventionStatusPageRequest {
  id: string;
}

export interface GetWorldDmRequest {
  userId: string;
}

export interface GetWorldGameRequest {
  id: string;
}

export interface GetWorldGameLeaderboardRequest {
  id: string;
}

export interface GetWorldGamePackageRequest {
  id: string;
}

export interface GetWorldGamePackageStatRequest {
  id: string;
  days?: number;
}

export interface GetWorldGamePackageVersionRequest {
  id: string;
}

export interface GetWorldGameTemplateRequest {
  kind: string;
  id?: string;
  name?: string;
}

export interface GetWorldInteractiveDesignRequest {
  id: string;
}

export interface GetWorldMarketRequest {
  kind: string;
  id: string;
}

export interface GetWorldNeighbourhoodClaimRequest {
  slug: string;
}

export interface GetWorldPartyChatRequest {
  id: string;
}

export interface GetWorldPlaceBoardRequest {
  slug: string;
}

export interface GetWorldPlaceCollectionRequest {
  slug: string;
  category: string;
  brand: string;
  model: string;
}

export interface GetWorldPlaceDropRequest {
  slug: string;
}

export interface GetWorldPlaceItemInterestRequest {
  slug: string;
  itemId: string;
}

export interface GetWorldPlaceLiveRequest {
  slug: string;
}

export interface GetWorldPlaceSellerRequest {
  slug: string;
}

export interface GetWorldPlaceShopPetRequest {
  slug: string;
}

export interface GetWorldPropertyPlotRequest {
  plotId: string;
}

export interface GetWorldPropertyRentalRequest {
  leaseId: string;
}

export interface GetWorldPropertyRentingRequest {
  leaseId: string;
}

export interface GetWorldSpaceRequest {
  slug: string;
}

export interface GetWorldStaffPostingRequest {
  id: string;
}

export interface GetWorldStandRequest {
  kind: string;
  id: string;
  storefrontId?: string;
}

export interface GetWorldStandShopRequest {
  storefrontId?: string;
}

export interface GetWorldStreetFundRequest {
  slug: string;
}

export interface GetWorldStreetOwnedRequest {
  id: string;
}

export interface GetWorldStreetTrespassBarrierRequest {
  slug: string;
}

export interface GetWorldTrialLeaderboardRequest {
  course: string;
}

export interface GetWorldVenueQuoteRequest {
  id: string;
  startsOn: string;
  endsOn: string;
}

export interface ListShowroomItemSearchRequest {
  id: string;
  storefrontId?: string;
  q?: string;
  brand?: string;
  category?: string;
  condition?: string;
  listed?: ListShowroomItemSearchListedEnum;
}

export interface ListShowroomsRequest {
  storefrontId?: string;
}

export interface ListSpatialSceneGrantsRequest {
  id: string;
}

export interface ListSpatialSceneWarehouseUnplacedRequest {
  id: string;
  q?: string;
  limit?: number;
}

export interface ListSpatialStreetLeasesRequest {
  slug: string;
}

export interface ListWorldAvatarClosetRequest {
  limit?: number;
  offset?: number;
}

export interface ListWorldContestStandingsRequest {
  id: string;
}

export interface ListWorldConventionExhibitorsRequest {
  id: string;
}

export interface ListWorldConventionMessagesRequest {
  id: string;
  _with?: string;
}

export interface ListWorldCosmCosmeticsRequest {
  tier?: ListWorldCosmCosmeticsTierEnum;
  slot?: string;
}

export interface ListWorldDecorCatalogueRequest {
  surface?: ListWorldDecorCatalogueSurfaceEnum;
}

export interface ListWorldDecorMarketRequest {
  pair?: string;
}

export interface ListWorldGamePackageReceiptsRequest {
  id: string;
}

export interface ListWorldInteractiveDesignsRequest {
  archived?: ListWorldInteractiveDesignsArchivedEnum;
}

export interface ListWorldJobBoardRequest {
  role?: ListWorldJobBoardRoleEnum;
  rail?: ListWorldJobBoardRailEnum;
  basis?: ListWorldJobBoardBasisEnum;
  place?: ListWorldJobBoardPlaceEnum;
  minPayCents?: number;
  minEmployerRep?: number;
  after?: string;
  before?: string;
  q?: string;
  sort?: ListWorldJobBoardSortEnum;
  limit?: number;
}

export interface ListWorldMarketRequest {
  kind?: ListWorldMarketKindEnum;
  mode?: ListWorldMarketModeEnum;
  street?: string;
  theme?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: ListWorldMarketSizeEnum;
  traffic?: ListWorldMarketTrafficEnum;
  sort?: ListWorldMarketSortEnum;
  offset?: number;
  limit?: number;
}

export interface ListWorldMarketStreetSignsRequest {
  slug: string;
}

export interface ListWorldPlaceBansRequest {
  slug: string;
}

export interface ListWorldPlaceBundlesRequest {
  slug: string;
}

export interface ListWorldPlaceCollectionsRequest {
  slug: string;
}

export interface ListWorldPlaceOffersRequest {
  slug: string;
}

export interface ListWorldPlaceRadarRequest {
  slug: string;
}

export interface ListWorldPlaceTradeTablesRequest {
  slug: string;
}

export interface ListWorldPlaceTradesRequest {
  slug: string;
}

export interface ListWorldPromotedRequest {
  kind?: ListWorldPromotedKindEnum;
  limit?: number;
}

export interface ListWorldProvenanceRequest {
  listingIds?: string;
}

export interface ListWorldSpaceRequestsRequest {
  slug: string;
}

export interface ListWorldSpacesRequest {
  venue?: ListWorldSpacesVenueEnum;
}

export interface ListWorldStaffApplicantsRequest {
  postingId?: string;
}

export interface ListWorldVenuesRequest {
  from?: string;
  to?: string;
}

export interface UpdateShowroomOperationRequest {
  updateShowroomRequest: UpdateShowroomRequest;
  storefrontId?: string;
}

export interface UpdateShowroom2OperationRequest {
  updateShowroom2Request: UpdateShowroom2Request;
  storefrontId?: string;
}

export interface UpdateShowroom3Request {
  id: string;
  updateShowroom2Request: UpdateShowroom2Request;
  storefrontId?: string;
}

export interface UpdateShowroomByIdRequest {
  id: string;
  updateShowroomRequest: UpdateShowroomRequest;
  storefrontId?: string;
}

export interface UpdateSpatialSceneCosmeticRequest {
  id: string;
}

export interface UpdateSpatialSceneNodeOperationRequest {
  id: string;
  nodeId: string;
  updateSpatialSceneNodeRequest: UpdateSpatialSceneNodeRequest;
}

export interface UpdateSpatialSceneSettingOperationRequest {
  id: string;
  updateSpatialSceneSettingRequest?: UpdateSpatialSceneSettingRequest;
}

export interface UpdateSpatialSceneShopLayoutOperationRequest {
  id: string;
  updateSpatialSceneShopLayoutRequest: UpdateSpatialSceneShopLayoutRequest;
}

export interface UpdateSpatialSceneWindowRequest {
  id: string;
  updateBrandDropListingRequest: UpdateBrandDropListingRequest;
}

export interface UpdateSpatialStreetDecorRequest {
  slug: string;
}

export interface UpdateSpatialStreetOwnedOperationRequest {
  id: string;
  updateSpatialStreetOwnedRequest: UpdateSpatialStreetOwnedRequest;
}

export interface UpdateWorldAttendantOperationRequest {
  updateWorldAttendantRequest: UpdateWorldAttendantRequest;
}

export interface UpdateWorldAvatarIdentityOperationRequest {
  updateWorldAvatarIdentityRequest?: UpdateWorldAvatarIdentityRequest;
}

export interface UpdateWorldAvatarLookOperationRequest {
  updateWorldAvatarLookRequest?: UpdateWorldAvatarLookRequest;
}

export interface UpdateWorldCapabilityWearOperationRequest {
  updateWorldCapabilityWearRequest?: UpdateWorldCapabilityWearRequest;
}

export interface UpdateWorldCollectionCapabilityRequest {
  chain: string;
  contract: string;
}

export interface UpdateWorldControlOperationRequest {
  updateWorldControlRequest?: UpdateWorldControlRequest;
}

export interface UpdateWorldConventionHallOperationRequest {
  id: string;
  updateWorldConventionHallRequest?: UpdateWorldConventionHallRequest;
}

export interface UpdateWorldConventionMyBoothRequest {
  id: string;
  updateBrandDropListingRequest?: UpdateBrandDropListingRequest;
}

export interface UpdateWorldConventionStatusOperationRequest {
  id: string;
  updateWorldConventionStatusRequest?: UpdateWorldConventionStatusRequest;
}

export interface UpdateWorldCosmDesignChainAutoUnlockRequest {
  id: string;
  enabledRequest?: EnabledRequest;
}

export interface UpdateWorldEmoteWheelOperationRequest {
  updateWorldEmoteWheelRequest: UpdateWorldEmoteWheelRequest;
}

export interface UpdateWorldFitValueShareOperationRequest {
  updateWorldFitValueShareRequest?: UpdateWorldFitValueShareRequest;
}

export interface UpdateWorldHomeOperationRequest {
  updateWorldHomeRequest?: UpdateWorldHomeRequest;
}

export interface UpdateWorldHomeBuilderOperationRequest {
  updateWorldHomeBuilderRequest: UpdateWorldHomeBuilderRequest;
}

export interface UpdateWorldHomeLayoutOperationRequest {
  updateWorldHomeLayoutRequest?: UpdateWorldHomeLayoutRequest;
}

export interface UpdateWorldHomeLayoutBySlugRequest {
  slug: string;
  updateWorldHomeLayoutRequest?: UpdateWorldHomeLayoutRequest;
}

export interface UpdateWorldInteractiveDesignDraftOperationRequest {
  id: string;
  updateWorldInteractiveDesignDraftRequest?: UpdateWorldInteractiveDesignDraftRequest;
}

export interface UpdateWorldListingHoldersOnlyRequest {
  id: string;
  enabledRequest?: EnabledRequest;
}

export interface UpdateWorldOutfitOperationRequest {
  id: string;
  updateWorldOutfitRequest: UpdateWorldOutfitRequest;
}

export interface UpdateWorldPetActiveOperationRequest {
  updateWorldPetActiveRequest: UpdateWorldPetActiveRequest;
}

export interface UpdateWorldPropertyPlotPhotoOperationRequest {
  plotId: string;
  updateWorldPropertyPlotPhotoRequest: UpdateWorldPropertyPlotPhotoRequest;
}

export interface UpdateWorldPropertyRentingOperationRequest {
  leaseId: string;
  updateWorldPropertyRentingRequest: UpdateWorldPropertyRentingRequest;
}

export interface UpdateWorldQuestPinOperationRequest {
  updateWorldQuestPinRequest: UpdateWorldQuestPinRequest;
}

export interface UpdateWorldRoomHolderGateRequest {
  id: string;
}

export interface UpdateWorldSpaceOperationRequest {
  slug: string;
  updateWorldSpaceRequest: UpdateWorldSpaceRequest;
}

export interface UpdateWorldSpaceHolderGateRequest {
  slug: string;
}

export interface UpdateWorldStaffPostingRequest {
  id: string;
  createWorldStaffPostingRequest: CreateWorldStaffPostingRequest;
}

export interface UpdateWorldStallBookingBoothRequest {
  id: string;
}

export interface UpdateWorldStreetOwnedThemeOperationRequest {
  id: string;
  updateWorldStreetOwnedThemeRequest: UpdateWorldStreetOwnedThemeRequest;
}

export class WorldApi extends runtime.BaseAPI {

  /**
   * Pack Break: your open pack of five real market pieces, or a fresh one. No prices until you pick.
   */
  async createGamePackBreakRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateGamePackBreakResponse>> {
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
      path: `/v1/games/pack-break`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateGamePackBreakResponseFromJSON(jsonValue));
  }

  /**
   * Pack Break: your open pack of five real market pieces, or a fresh one. No prices until you pick.
   */
  async createGamePackBreak(initOverrides?: RequestInit): Promise<CreateGamePackBreakResponse> {
    const response = await this.createGamePackBreakRaw(initOverrides);
    return await response.value();
  }

  /**
   * Pick the pull you think is worth the most: every lowest open ask is revealed, and a win earns a fee-back coupon.
   */
  async createGamePackBreakPickRaw(requestParameters: CreateGamePackBreakPickOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateGamePackBreakPickResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createGamePackBreakPick.');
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
      path: `/v1/games/pack-break/{id}/pick`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateGamePackBreakPickRequestToJSON(requestParameters.createGamePackBreakPickRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateGamePackBreakPickResponseFromJSON(jsonValue));
  }

  /**
   * Pick the pull you think is worth the most: every lowest open ask is revealed, and a win earns a fee-back coupon.
   */
  async createGamePackBreakPick(requestParameters: CreateGamePackBreakPickOperationRequest, initOverrides?: RequestInit): Promise<CreateGamePackBreakPickResponse> {
    const response = await this.createGamePackBreakPickRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a showroom. The first is included; an extra one has a monthly fee and is added in the dashboard (402 world_payment_failed here).
   */
  async createShowroomRaw(requestParameters: CreateShowroomOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateShowroomResponse>> {
    if (requestParameters.createShowroomRequest === null || requestParameters.createShowroomRequest === undefined) {
      throw new runtime.RequiredError('createShowroomRequest','Required parameter requestParameters.createShowroomRequest was null or undefined when calling createShowroom.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showrooms`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateShowroomRequestToJSON(requestParameters.createShowroomRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Add a showroom. The first is included; an extra one has a monthly fee and is added in the dashboard (402 world_payment_failed here).
   */
  async createShowroom(requestParameters: CreateShowroomOperationRequest, initOverrides?: RequestInit): Promise<CreateShowroomResponse> {
    const response = await this.createShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stand a showroom on a plot your store owns or rents (403 when it does not; 409 when another showroom stands there).
   */
  async createShowroomPlacementRaw(requestParameters: CreateShowroomPlacementOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateShowroomPlacementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createShowroomPlacement.');
    }

    if (requestParameters.createShowroomPlacementRequest === null || requestParameters.createShowroomPlacementRequest === undefined) {
      throw new runtime.RequiredError('createShowroomPlacementRequest','Required parameter requestParameters.createShowroomPlacementRequest was null or undefined when calling createShowroomPlacement.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showrooms/{id}/placement`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateShowroomPlacementRequestToJSON(requestParameters.createShowroomPlacementRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateShowroomPlacementResponseFromJSON(jsonValue));
  }

  /**
   * Stand a showroom on a plot your store owns or rents (403 when it does not; 409 when another showroom stands there).
   */
  async createShowroomPlacement(requestParameters: CreateShowroomPlacementOperationRequest, initOverrides?: RequestInit): Promise<CreateShowroomPlacementResponse> {
    const response = await this.createShowroomPlacementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Redeem an invite code (dashes optional); returns the room it opens.
   */
  async createSpatialInviteAcceptRaw(requestParameters: CreateSpatialInviteAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialInviteAcceptResponse>> {
    if (requestParameters.createOrderPackScanRequest === null || requestParameters.createOrderPackScanRequest === undefined) {
      throw new runtime.RequiredError('createOrderPackScanRequest','Required parameter requestParameters.createOrderPackScanRequest was null or undefined when calling createSpatialInviteAccept.');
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
      path: `/v1/spatial/invites/accept`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderPackScanRequestToJSON(requestParameters.createOrderPackScanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialInviteAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Redeem an invite code (dashes optional); returns the room it opens.
   */
  async createSpatialInviteAccept(requestParameters: CreateSpatialInviteAcceptRequest, initOverrides?: RequestInit): Promise<CreateSpatialInviteAcceptResponse> {
    const response = await this.createSpatialInviteAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw a lease offer nobody has accepted yet.
   */
  async createSpatialPropertyLeaseWithdrawRaw(requestParameters: CreateSpatialPropertyLeaseWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDaoProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyLeaseWithdraw.');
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
      path: `/v1/spatial/property/leases/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDaoProposalResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw a lease offer nobody has accepted yet.
   */
  async createSpatialPropertyLeaseWithdraw(requestParameters: CreateSpatialPropertyLeaseWithdrawRequest, initOverrides?: RequestInit): Promise<DeleteDaoProposalResponse> {
    const response = await this.createSpatialPropertyLeaseWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a 3D room: a collection (your items on shelves) or a warehouse (racks you arrange). Private until you make it public.
   */
  async createSpatialSceneRaw(requestParameters: CreateSpatialSceneOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialSceneResponse>> {
    if (requestParameters.createSpatialSceneRequest === null || requestParameters.createSpatialSceneRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneRequest','Required parameter requestParameters.createSpatialSceneRequest was null or undefined when calling createSpatialScene.');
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
      path: `/v1/spatial/scenes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneRequestToJSON(requestParameters.createSpatialSceneRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialSceneResponseFromJSON(jsonValue));
  }

  /**
   * Start a 3D room: a collection (your items on shelves) or a warehouse (racks you arrange). Private until you make it public.
   */
  async createSpatialScene(requestParameters: CreateSpatialSceneOperationRequest, initOverrides?: RequestInit): Promise<SpatialSceneResponse> {
    const response = await this.createSpatialSceneRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Let a specific user into one of your rooms (visitor or staff), no code needed.
   */
  async createSpatialSceneGrantRaw(requestParameters: CreateSpatialSceneGrantOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialSceneGrantResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneGrant.');
    }

    if (requestParameters.createSpatialSceneGrantRequest === null || requestParameters.createSpatialSceneGrantRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneGrantRequest','Required parameter requestParameters.createSpatialSceneGrantRequest was null or undefined when calling createSpatialSceneGrant.');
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
      path: `/v1/spatial/scenes/{id}/grants`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneGrantRequestToJSON(requestParameters.createSpatialSceneGrantRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Let a specific user into one of your rooms (visitor or staff), no code needed.
   */
  async createSpatialSceneGrant(requestParameters: CreateSpatialSceneGrantOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialSceneGrantResponse> {
    const response = await this.createSpatialSceneGrantRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mint an invite code to one of your rooms (visitor or staff, optional expiry in hours). The code is in this response only: just its hash is stored.
   */
  async createSpatialSceneInviteRaw(requestParameters: CreateSpatialSceneInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialSceneInviteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneInvite.');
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
      path: `/v1/spatial/scenes/{id}/invites`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneInviteRequestToJSON(requestParameters.createSpatialSceneInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialSceneInviteResponseFromJSON(jsonValue));
  }

  /**
   * Mint an invite code to one of your rooms (visitor or staff, optional expiry in hours). The code is in this response only: just its hash is stored.
   */
  async createSpatialSceneInvite(requestParameters: CreateSpatialSceneInviteOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialSceneInviteResponse> {
    const response = await this.createSpatialSceneInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a unit (rack, shelf, bin) to one of your warehouse rooms.
   */
  async createSpatialSceneNodeRaw(requestParameters: CreateSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialSceneNodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneNode.');
    }

    if (requestParameters.createSpatialSceneNodeRequest === null || requestParameters.createSpatialSceneNodeRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneNodeRequest','Required parameter requestParameters.createSpatialSceneNodeRequest was null or undefined when calling createSpatialSceneNode.');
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
      path: `/v1/spatial/scenes/{id}/nodes`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneNodeRequestToJSON(requestParameters.createSpatialSceneNodeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialSceneNodeResponseFromJSON(jsonValue));
  }

  /**
   * Add a unit (rack, shelf, bin) to one of your warehouse rooms.
   */
  async createSpatialSceneNode(requestParameters: CreateSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialSceneNodeResponse> {
    const response = await this.createSpatialSceneNodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pin an inventory item to a slot in one of your rooms: by warehouse nodeId, or by a collection container key and index.
   */
  async createSpatialScenePlaceRaw(requestParameters: CreateSpatialScenePlaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialScenePlaceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialScenePlace.');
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
      path: `/v1/spatial/scenes/{id}/place`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialScenePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Pin an inventory item to a slot in one of your rooms: by warehouse nodeId, or by a collection container key and index.
   */
  async createSpatialScenePlace(requestParameters: CreateSpatialScenePlaceRequest, initOverrides?: RequestInit): Promise<CreateSpatialScenePlaceResponse> {
    const response = await this.createSpatialScenePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename one of your rooms.
   */
  async createSpatialSceneRenameRaw(requestParameters: CreateSpatialSceneRenameOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialSceneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneRename.');
    }

    if (requestParameters.createSpatialSceneRenameRequest === null || requestParameters.createSpatialSceneRenameRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneRenameRequest','Required parameter requestParameters.createSpatialSceneRenameRequest was null or undefined when calling createSpatialSceneRename.');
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
      path: `/v1/spatial/scenes/{id}/rename`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneRenameRequestToJSON(requestParameters.createSpatialSceneRenameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialSceneResponseFromJSON(jsonValue));
  }

  /**
   * Rename one of your rooms.
   */
  async createSpatialSceneRename(requestParameters: CreateSpatialSceneRenameOperationRequest, initOverrides?: RequestInit): Promise<SpatialSceneResponse> {
    const response = await this.createSpatialSceneRenameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Place an inventory item in a section and display of your shop room.
   */
  async createSpatialSceneShopPlaceRaw(requestParameters: CreateSpatialSceneShopPlaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialSceneShopPlaceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneShopPlace.');
    }

    if (requestParameters.createSpatialSceneShopPlaceRequest === null || requestParameters.createSpatialSceneShopPlaceRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneShopPlaceRequest','Required parameter requestParameters.createSpatialSceneShopPlaceRequest was null or undefined when calling createSpatialSceneShopPlace.');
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
      path: `/v1/spatial/scenes/{id}/shop/place`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneShopPlaceRequestToJSON(requestParameters.createSpatialSceneShopPlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialSceneShopPlaceResponseFromJSON(jsonValue));
  }

  /**
   * Place an inventory item in a section and display of your shop room.
   */
  async createSpatialSceneShopPlace(requestParameters: CreateSpatialSceneShopPlaceOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialSceneShopPlaceResponse> {
    const response = await this.createSpatialSceneShopPlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clear every pin in one of your rooms, so it arranges itself again.
   */
  async createSpatialSceneUnpinRaw(requestParameters: CreateSpatialSceneUnpinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneNodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneUnpin.');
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
      path: `/v1/spatial/scenes/{id}/unpin`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneNodeResponseFromJSON(jsonValue));
  }

  /**
   * Clear every pin in one of your rooms, so it arranges itself again.
   */
  async createSpatialSceneUnpin(requestParameters: CreateSpatialSceneUnpinRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneNodeResponse> {
    const response = await this.createSpatialSceneUnpinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make one of your rooms private, unlisted (anyone with the link) or public (in the lobby and searchable).
   */
  async createSpatialSceneVisibilityRaw(requestParameters: CreateSpatialSceneVisibilityOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialSceneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneVisibility.');
    }

    if (requestParameters.createSpatialSceneVisibilityRequest === null || requestParameters.createSpatialSceneVisibilityRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneVisibilityRequest','Required parameter requestParameters.createSpatialSceneVisibilityRequest was null or undefined when calling createSpatialSceneVisibility.');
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
      path: `/v1/spatial/scenes/{id}/visibility`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneVisibilityRequestToJSON(requestParameters.createSpatialSceneVisibilityRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialSceneResponseFromJSON(jsonValue));
  }

  /**
   * Make one of your rooms private, unlisted (anyone with the link) or public (in the lobby and searchable).
   */
  async createSpatialSceneVisibility(requestParameters: CreateSpatialSceneVisibilityOperationRequest, initOverrides?: RequestInit): Promise<SpatialSceneResponse> {
    const response = await this.createSpatialSceneVisibilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Put an inventory item (or unit) on a rack in one of your warehouse rooms.
   */
  async createSpatialSceneWarehouseStockRaw(requestParameters: CreateSpatialSceneWarehouseStockOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialScenePlaceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialSceneWarehouseStock.');
    }

    if (requestParameters.createSpatialSceneWarehouseStockRequest === null || requestParameters.createSpatialSceneWarehouseStockRequest === undefined) {
      throw new runtime.RequiredError('createSpatialSceneWarehouseStockRequest','Required parameter requestParameters.createSpatialSceneWarehouseStockRequest was null or undefined when calling createSpatialSceneWarehouseStock.');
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
      path: `/v1/spatial/scenes/{id}/warehouse/stock`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialSceneWarehouseStockRequestToJSON(requestParameters.createSpatialSceneWarehouseStockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialScenePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Put an inventory item (or unit) on a rack in one of your warehouse rooms.
   */
  async createSpatialSceneWarehouseStock(requestParameters: CreateSpatialSceneWarehouseStockOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialScenePlaceResponse> {
    const response = await this.createSpatialSceneWarehouseStockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept a street admission: an application to a street your store owns, or an invitation to your store shop. Seats the shop.
   */
  async createSpatialStreetAdmissionAcceptRaw(requestParameters: CreateSpatialStreetAdmissionAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetAdmissionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialStreetAdmissionAccept.');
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
      path: `/v1/spatial/streets/admissions/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetAdmissionResponseFromJSON(jsonValue));
  }

  /**
   * Accept a street admission: an application to a street your store owns, or an invitation to your store shop. Seats the shop.
   */
  async createSpatialStreetAdmissionAccept(requestParameters: CreateSpatialStreetAdmissionAcceptRequest, initOverrides?: RequestInit): Promise<SpatialStreetAdmissionResponse> {
    const response = await this.createSpatialStreetAdmissionAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a street admission: an application to a street your store owns, or an invitation to your store shop.
   */
  async createSpatialStreetAdmissionDeclineRaw(requestParameters: CreateSpatialStreetAdmissionDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetAdmissionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialStreetAdmissionDecline.');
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
      path: `/v1/spatial/streets/admissions/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetAdmissionResponseFromJSON(jsonValue));
  }

  /**
   * Decline a street admission: an application to a street your store owns, or an invitation to your store shop.
   */
  async createSpatialStreetAdmissionDecline(requestParameters: CreateSpatialStreetAdmissionDeclineRequest, initOverrides?: RequestInit): Promise<SpatialStreetAdmissionResponse> {
    const response = await this.createSpatialStreetAdmissionDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take back a street admission your store sent: its shop application, or an invitation from its street.
   */
  async createSpatialStreetAdmissionWithdrawRaw(requestParameters: CreateSpatialStreetAdmissionWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetAdmissionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialStreetAdmissionWithdraw.');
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
      path: `/v1/spatial/streets/admissions/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetAdmissionResponseFromJSON(jsonValue));
  }

  /**
   * Take back a street admission your store sent: its shop application, or an invitation from its street.
   */
  async createSpatialStreetAdmissionWithdraw(requestParameters: CreateSpatialStreetAdmissionWithdrawRequest, initOverrides?: RequestInit): Promise<SpatialStreetAdmissionResponse> {
    const response = await this.createSpatialStreetAdmissionWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask to open your shop on a street whose owner reviews applications.
   */
  async createSpatialStreetApplyRaw(requestParameters: CreateSpatialStreetApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialStreetApplyResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createSpatialStreetApply.');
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
      path: `/v1/spatial/streets/{slug}/apply`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialStreetApplyResponseFromJSON(jsonValue));
  }

  /**
   * Ask to open your shop on a street whose owner reviews applications.
   */
  async createSpatialStreetApply(requestParameters: CreateSpatialStreetApplyRequest, initOverrides?: RequestInit): Promise<CreateSpatialStreetApplyResponse> {
    const response = await this.createSpatialStreetApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite a shop (by its slug) to open on a street you own.
   */
  async createSpatialStreetInviteRaw(requestParameters: CreateSpatialStreetInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialStreetApplyResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createSpatialStreetInvite.');
    }

    if (requestParameters.createSpatialStreetInviteRequest === null || requestParameters.createSpatialStreetInviteRequest === undefined) {
      throw new runtime.RequiredError('createSpatialStreetInviteRequest','Required parameter requestParameters.createSpatialStreetInviteRequest was null or undefined when calling createSpatialStreetInvite.');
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
      path: `/v1/spatial/streets/{slug}/invite`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSpatialStreetInviteRequestToJSON(requestParameters.createSpatialStreetInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialStreetApplyResponseFromJSON(jsonValue));
  }

  /**
   * Invite a shop (by its slug) to open on a street you own.
   */
  async createSpatialStreetInvite(requestParameters: CreateSpatialStreetInviteOperationRequest, initOverrides?: RequestInit): Promise<CreateSpatialStreetApplyResponse> {
    const response = await this.createSpatialStreetInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One test answer from your AI attendant, on your own AI key (409 ai_key_required without one).
   */
  async createWorldAttendantTestChatRaw(requestParameters: CreateWorldAttendantTestChatOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldAttendantTestChatResponse>> {
    if (requestParameters.createWorldAttendantTestChatRequest === null || requestParameters.createWorldAttendantTestChatRequest === undefined) {
      throw new runtime.RequiredError('createWorldAttendantTestChatRequest','Required parameter requestParameters.createWorldAttendantTestChatRequest was null or undefined when calling createWorldAttendantTestChat.');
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
      path: `/v1/world/attendant/test-chat`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldAttendantTestChatRequestToJSON(requestParameters.createWorldAttendantTestChatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldAttendantTestChatResponseFromJSON(jsonValue));
  }

  /**
   * One test answer from your AI attendant, on your own AI key (409 ai_key_required without one).
   */
  async createWorldAttendantTestChat(requestParameters: CreateWorldAttendantTestChatOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldAttendantTestChatResponse> {
    const response = await this.createWorldAttendantTestChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wear something you already own -- exactly ONE of { cosmeticId } (a cosmetic you hold), { receiptId } (a Crossly purchase from your closet) or { inventoryItemId } (your own stock). The slot comes from the thing itself; slot is only a fallback for an item with no catalog shape. Replaces whatever was in that slot. Moves no money. Answers the slot and your loadout after the change.
   */
  async createWorldAvatarEquipRaw(requestParameters: CreateWorldAvatarEquipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldAvatarEquipResponse>> {
    if (requestParameters.createWorldAvatarEquipRequest === null || requestParameters.createWorldAvatarEquipRequest === undefined) {
      throw new runtime.RequiredError('createWorldAvatarEquipRequest','Required parameter requestParameters.createWorldAvatarEquipRequest was null or undefined when calling createWorldAvatarEquip.');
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
      path: `/v1/world/avatar/equip`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldAvatarEquipRequestToJSON(requestParameters.createWorldAvatarEquipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldAvatarEquipResponseFromJSON(jsonValue));
  }

  /**
   * Wear something you already own -- exactly ONE of { cosmeticId } (a cosmetic you hold), { receiptId } (a Crossly purchase from your closet) or { inventoryItemId } (your own stock). The slot comes from the thing itself; slot is only a fallback for an item with no catalog shape. Replaces whatever was in that slot. Moves no money. Answers the slot and your loadout after the change.
   */
  async createWorldAvatarEquip(requestParameters: CreateWorldAvatarEquipOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldAvatarEquipResponse> {
    const response = await this.createWorldAvatarEquipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take off whatever is in one slot. Idempotent: an empty slot answers removed:false. Answers your loadout after the change.
   */
  async createWorldAvatarUnequipRaw(requestParameters: CreateWorldAvatarUnequipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldAvatarUnequipResponse>> {
    if (requestParameters.createWorldAvatarUnequipRequest === null || requestParameters.createWorldAvatarUnequipRequest === undefined) {
      throw new runtime.RequiredError('createWorldAvatarUnequipRequest','Required parameter requestParameters.createWorldAvatarUnequipRequest was null or undefined when calling createWorldAvatarUnequip.');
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
      path: `/v1/world/avatar/unequip`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldAvatarUnequipRequestToJSON(requestParameters.createWorldAvatarUnequipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldAvatarUnequipResponseFromJSON(jsonValue));
  }

  /**
   * Take off whatever is in one slot. Idempotent: an empty slot answers removed:false. Answers your loadout after the change.
   */
  async createWorldAvatarUnequip(requestParameters: CreateWorldAvatarUnequipOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldAvatarUnequipResponse> {
    const response = await this.createWorldAvatarUnequipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Author a wearable for a body slot (a mesh profile and params, an asking price in COSM base units as a string). A submission: inactive until an operator approves it.
   */
  async createWorldAvatarWearableRaw(requestParameters: CreateWorldAvatarWearableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldAvatarWearableResponse>> {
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
      path: `/v1/world/avatar/wearables`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldAvatarWearableRequestToJSON(requestParameters.createWorldAvatarWearableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldAvatarWearableResponseFromJSON(jsonValue));
  }

  /**
   * Author a wearable for a body slot (a mesh profile and params, an asking price in COSM base units as a string). A submission: inactive until an operator approves it.
   */
  async createWorldAvatarWearable(requestParameters: CreateWorldAvatarWearableOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldAvatarWearableResponse> {
    const response = await this.createWorldAvatarWearableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set up a skill contest on a game placed in your place: title, game (its instance id), entry { mode, feeCents? }, prizes by place, funder, window, attempts. Paid entry needs the operator to allow it where it runs.
   */
  async createWorldContestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldContestResponse>> {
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
      path: `/v1/world/contests`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldContestResponseFromJSON(jsonValue));
  }

  /**
   * Set up a skill contest on a game placed in your place: title, game (its instance id), entry { mode, feeCents? }, prizes by place, funder, window, attempts. Paid entry needs the operator to allow it where it runs.
   */
  async createWorldContest(initOverrides?: RequestInit): Promise<CreateWorldContestResponse> {
    const response = await this.createWorldContestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Read the fee of a paid entry back from Stripe and settle it (safe to repeat).
   */
  async createWorldContestEntrySettlePaymentRaw(requestParameters: CreateWorldContestEntrySettlePaymentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldContestEntrySettlePaymentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldContestEntrySettlePayment.');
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
      path: `/v1/world/contests/entries/{id}/settle-payment`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldContestEntrySettlePaymentResponseFromJSON(jsonValue));
  }

  /**
   * Read the fee of a paid entry back from Stripe and settle it (safe to repeat).
   */
  async createWorldContestEntrySettlePayment(requestParameters: CreateWorldContestEntrySettlePaymentRequest, initOverrides?: RequestInit): Promise<CreateWorldContestEntrySettlePaymentResponse> {
    const response = await this.createWorldContestEntrySettlePaymentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Enter a contest. Free and sponsored contests take you in at once; a paid one answers a client secret to pay the entry fee.
   */
  async createWorldContestJoinRaw(requestParameters: CreateWorldContestJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldContestJoinResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldContestJoin.');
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
      path: `/v1/world/contests/{id}/join`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldContestJoinResponseFromJSON(jsonValue));
  }

  /**
   * Enter a contest. Free and sponsored contests take you in at once; a paid one answers a client secret to pay the entry fee.
   */
  async createWorldContestJoin(requestParameters: CreateWorldContestJoinRequest, initOverrides?: RequestInit): Promise<CreateWorldContestJoinResponse> {
    const response = await this.createWorldContestJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Host a convention in one of your rooms: title, dates, tables and how sellers get one (invite, free, a fee in cents, or a revenue share in basis points).
   */
  async createWorldConventionRaw(requestParameters: CreateWorldConventionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionResponse>> {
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
      path: `/v1/world/conventions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionRequestToJSON(requestParameters.createWorldConventionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionResponseFromJSON(jsonValue));
  }

  /**
   * Host a convention in one of your rooms: title, dates, tables and how sellers get one (invite, free, a fee in cents, or a revenue share in basis points).
   */
  async createWorldConvention(requestParameters: CreateWorldConventionOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldConventionResponse> {
    const response = await this.createWorldConventionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept: your own invitation (no body), or, as host, an application (username).
   */
  async createWorldConventionAcceptRaw(requestParameters: CreateWorldConventionAcceptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionAccept.');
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
      path: `/v1/world/conventions/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionAcceptRequestToJSON(requestParameters.createWorldConventionAcceptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept: your own invitation (no body), or, as host, an application (username).
   */
  async createWorldConventionAccept(requestParameters: CreateWorldConventionAcceptOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionAcceptResponse> {
    const response = await this.createWorldConventionAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask for a table at a convention.
   */
  async createWorldConventionApplyRaw(requestParameters: CreateWorldConventionApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionApply.');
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
      path: `/v1/world/conventions/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionApplyResponseFromJSON(jsonValue));
  }

  /**
   * Ask for a table at a convention.
   */
  async createWorldConventionApply(requestParameters: CreateWorldConventionApplyRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionApplyResponse> {
    const response = await this.createWorldConventionApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply for a booth tier (or book it at once in open mode): { tierId, note?, categories? }.
   */
  async createWorldConventionBoothApplyRaw(requestParameters: CreateWorldConventionBoothApplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionBoothApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionBoothApply.');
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
      path: `/v1/world/conventions/{id}/booths/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionBoothApplyRequestToJSON(requestParameters.createWorldConventionBoothApplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionBoothApplyResponseFromJSON(jsonValue));
  }

  /**
   * Apply for a booth tier (or book it at once in open mode): { tierId, note?, categories? }.
   */
  async createWorldConventionBoothApply(requestParameters: CreateWorldConventionBoothApplyOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionBoothApplyResponse> {
    const response = await this.createWorldConventionBoothApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay your booth fee to the organiser on a Worlds rail: { rail: \"cash\" | \"cbx\" }. Once per booth. Full-access token and Idempotency-Key required.
   */
  async createWorldConventionBoothFeeRaw(requestParameters: CreateWorldConventionBoothFeeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionBoothFeeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionBoothFee.');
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
      path: `/v1/world/conventions/{id}/booth-fee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionBoothFeeRequestToJSON(requestParameters.createWorldConventionBoothFeeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionBoothFeeResponseFromJSON(jsonValue));
  }

  /**
   * Pay your booth fee to the organiser on a Worlds rail: { rail: \"cash\" | \"cbx\" }. Once per booth. Full-access token and Idempotency-Key required.
   */
  async createWorldConventionBoothFee(requestParameters: CreateWorldConventionBoothFeeOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionBoothFeeResponse> {
    const response = await this.createWorldConventionBoothFeeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check in: the organiser names { exhibitorId }; an exhibitor checks themselves in with {}.
   */
  async createWorldConventionCheckInRaw(requestParameters: CreateWorldConventionCheckInOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionCheckInResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionCheckIn.');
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
      path: `/v1/world/conventions/{id}/check-in`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionCheckInRequestToJSON(requestParameters.createWorldConventionCheckInRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionCheckInResponseFromJSON(jsonValue));
  }

  /**
   * Check in: the organiser names { exhibitorId }; an exhibitor checks themselves in with {}.
   */
  async createWorldConventionCheckIn(requestParameters: CreateWorldConventionCheckInOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionCheckInResponse> {
    const response = await this.createWorldConventionCheckInRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a convention in full: venue + days (rented and paid now on the rail), hours, theme, booth tiers and prices, application or open booking, seller limits, promotion. Full-access token and Idempotency-Key required.
   */
  async createWorldConventionFullRaw(requestParameters: CreateWorldConventionFullOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionManageResponse>> {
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
      path: `/v1/world/conventions/full`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionFullRequestToJSON(requestParameters.createWorldConventionFullRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionManageResponseFromJSON(jsonValue));
  }

  /**
   * Create a convention in full: venue + days (rented and paid now on the rail), hours, theme, booth tiers and prices, application or open booking, seller limits, promotion. Full-access token and Idempotency-Key required.
   */
  async createWorldConventionFull(requestParameters: CreateWorldConventionFullOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldConventionManageResponse> {
    const response = await this.createWorldConventionFullRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite a seller (by shop handle) to a convention you host.
   */
  async createWorldConventionInviteRaw(requestParameters: CreateWorldConventionInviteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceInviteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionInvite.');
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
      path: `/v1/world/conventions/{id}/invite`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionPaidRequestToJSON(requestParameters.createWorldConventionPaidRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite a seller (by shop handle) to a convention you host.
   */
  async createWorldConventionInvite(requestParameters: CreateWorldConventionInviteRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceInviteResponse> {
    const response = await this.createWorldConventionInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a convention message: { body, toUserId? }. The organiser writes to one seller or every seller; an exhibitor writes to the organiser.
   */
  async createWorldConventionMessageRaw(requestParameters: CreateWorldConventionMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionMessageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionMessage.');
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
      path: `/v1/world/conventions/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionMessageRequestToJSON(requestParameters.createWorldConventionMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionMessageResponseFromJSON(jsonValue));
  }

  /**
   * Send a convention message: { body, toUserId? }. The organiser writes to one seller or every seller; an exhibitor writes to the organiser.
   */
  async createWorldConventionMessage(requestParameters: CreateWorldConventionMessageOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionMessageResponse> {
    const response = await this.createWorldConventionMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host, record that a seller (username) paid their table fee off-platform. Moves no money.
   */
  async createWorldConventionPaidRaw(requestParameters: CreateWorldConventionPaidOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionPaid.');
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
      path: `/v1/world/conventions/{id}/paid`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionPaidRequestToJSON(requestParameters.createWorldConventionPaidRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * As host, record that a seller (username) paid their table fee off-platform. Moves no money.
   */
  async createWorldConventionPaid(requestParameters: CreateWorldConventionPaidOperationRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createWorldConventionPaidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Move an accepted seller to another booth of their tier (swaps with whoever is there): { exhibitorId, boothKey }.
   */
  async createWorldConventionSellerAssignRaw(requestParameters: CreateWorldConventionSellerAssignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionSellerAssignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionSellerAssign.');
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
      path: `/v1/world/conventions/{id}/sellers/assign`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionSellerAssignRequestToJSON(requestParameters.createWorldConventionSellerAssignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionSellerAssignResponseFromJSON(jsonValue));
  }

  /**
   * Move an accepted seller to another booth of their tier (swaps with whoever is there): { exhibitorId, boothKey }.
   */
  async createWorldConventionSellerAssign(requestParameters: CreateWorldConventionSellerAssignOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionSellerAssignResponse> {
    const response = await this.createWorldConventionSellerAssignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve (terms frozen, a booth assigned) or decline an application: { exhibitorId, decision }.
   */
  async createWorldConventionSellerDecideRaw(requestParameters: CreateWorldConventionSellerDecideOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldConventionBoothApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionSellerDecide.');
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
      path: `/v1/world/conventions/{id}/sellers/decide`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionSellerDecideRequestToJSON(requestParameters.createWorldConventionSellerDecideRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldConventionBoothApplyResponseFromJSON(jsonValue));
  }

  /**
   * Approve (terms frozen, a booth assigned) or decline an application: { exhibitorId, decision }.
   */
  async createWorldConventionSellerDecide(requestParameters: CreateWorldConventionSellerDecideOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldConventionBoothApplyResponse> {
    const response = await this.createWorldConventionSellerDecideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw your table or decline your invitation; as host, decline someone (username).
   */
  async createWorldConventionWithdrawRaw(requestParameters: CreateWorldConventionWithdrawOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldConventionWithdraw.');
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
      path: `/v1/world/conventions/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldConventionWithdrawRequestToJSON(requestParameters.createWorldConventionWithdrawRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw your table or decline your invitation; as host, decline someone (username).
   */
  async createWorldConventionWithdraw(requestParameters: CreateWorldConventionWithdrawOperationRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createWorldConventionWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a crew you own: { name (2-32 chars), tag (2-5 letters or digits, shown on members\' nameplates) }. Answers its id and join code. 409 when you are already in a crew.
   */
  async createWorldCrewRaw(requestParameters: CreateWorldCrewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCrewResponse>> {
    if (requestParameters.createWorldCrewRequest === null || requestParameters.createWorldCrewRequest === undefined) {
      throw new runtime.RequiredError('createWorldCrewRequest','Required parameter requestParameters.createWorldCrewRequest was null or undefined when calling createWorldCrew.');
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
      path: `/v1/world/crews`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldCrewRequestToJSON(requestParameters.createWorldCrewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCrewResponseFromJSON(jsonValue));
  }

  /**
   * Start a crew you own: { name (2-32 chars), tag (2-5 letters or digits, shown on members\' nameplates) }. Answers its id and join code. 409 when you are already in a crew.
   */
  async createWorldCrew(requestParameters: CreateWorldCrewOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldCrewResponse> {
    const response = await this.createWorldCrewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say a line to your crew (body: text, up to 400 characters). Returns data.messages, the crew chat ring (the last 50 lines, kept in memory only), and data.said when your line went out; a blocked or too-quick line is dropped silently. 404 when you are in no crew.
   */
  async createWorldCrewChatRaw(requestParameters: CreateWorldCrewChatOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse>> {
    if (requestParameters.createWorldCrewChatRequest === null || requestParameters.createWorldCrewChatRequest === undefined) {
      throw new runtime.RequiredError('createWorldCrewChatRequest','Required parameter requestParameters.createWorldCrewChatRequest was null or undefined when calling createWorldCrewChat.');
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
      path: `/v1/world/crew/chat`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldCrewChatRequestToJSON(requestParameters.createWorldCrewChatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponseFromJSON(jsonValue));
  }

  /**
   * Say a line to your crew (body: text, up to 400 characters). Returns data.messages, the crew chat ring (the last 50 lines, kept in memory only), and data.said when your line went out; a blocked or too-quick line is dropped silently. 404 when you are in no crew.
   */
  async createWorldCrewChat(requestParameters: CreateWorldCrewChatOperationRequest, initOverrides?: RequestInit): Promise<WorldResponse> {
    const response = await this.createWorldCrewChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a crew by the code a member gave you. 404 for an unknown code, 409 when you are already in a crew or it is full (30).
   */
  async createWorldCrewJoinRaw(requestParameters: CreateWorldCrewJoinOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCrewJoinResponse>> {
    if (requestParameters.createWorldCrewJoinRequest === null || requestParameters.createWorldCrewJoinRequest === undefined) {
      throw new runtime.RequiredError('createWorldCrewJoinRequest','Required parameter requestParameters.createWorldCrewJoinRequest was null or undefined when calling createWorldCrewJoin.');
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
      path: `/v1/world/crews/join`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldCrewJoinRequestToJSON(requestParameters.createWorldCrewJoinRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCrewJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a crew by the code a member gave you. 404 for an unknown code, 409 when you are already in a crew or it is full (30).
   */
  async createWorldCrewJoin(requestParameters: CreateWorldCrewJoinOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldCrewJoinResponse> {
    const response = await this.createWorldCrewJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave your crew. If you own it, the crew is disbanded. Idempotent: leaving when in none succeeds.
   */
  async createWorldCrewLeaveRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCrewLeaveResponse>> {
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
      path: `/v1/world/crews/leave`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCrewLeaveResponseFromJSON(jsonValue));
  }

  /**
   * Leave your crew. If you own it, the crew is disbanded. Idempotent: leaving when in none succeeds.
   */
  async createWorldCrewLeave(initOverrides?: RequestInit): Promise<CreateWorldCrewLeaveResponse> {
    const response = await this.createWorldCrewLeaveRaw(initOverrides);
    return await response.value();
  }

  /**
   * Author a decor design (what it unlocks, a mesh profile and params, an asking price in COSM base units as a string). Inactive until an operator approves it.
   */
  async createWorldDecorDesignRaw(requestParameters: CreateWorldDecorDesignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldDecorDesignResponse>> {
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
      path: `/v1/world/decor/designs`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldDecorDesignRequestToJSON(requestParameters.createWorldDecorDesignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldDecorDesignResponseFromJSON(jsonValue));
  }

  /**
   * Author a decor design (what it unlocks, a mesh profile and params, an asking price in COSM base units as a string). Inactive until an operator approves it.
   */
  async createWorldDecorDesign(requestParameters: CreateWorldDecorDesignOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldDecorDesignResponse> {
    const response = await this.createWorldDecorDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send one of your decor designs to the review queue.
   */
  async createWorldDecorDesignSubmitRaw(requestParameters: CreateWorldDecorDesignSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldDecorDesignSubmitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldDecorDesignSubmit.');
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
      path: `/v1/world/decor/designs/{id}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldDecorDesignSubmitResponseFromJSON(jsonValue));
  }

  /**
   * Send one of your decor designs to the review queue.
   */
  async createWorldDecorDesignSubmit(requestParameters: CreateWorldDecorDesignSubmitRequest, initOverrides?: RequestInit): Promise<CreateWorldDecorDesignSubmitResponse> {
    const response = await this.createWorldDecorDesignSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a placed decor piece back into your inventory; answers the inventory after.
   */
  async createWorldDecorRetractRaw(requestParameters: CreateWorldDecorRetractOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldDecorRetractResponse>> {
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
      path: `/v1/world/decor/retract`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldDecorRetractRequestToJSON(requestParameters.createWorldDecorRetractRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldDecorRetractResponseFromJSON(jsonValue));
  }

  /**
   * Take a placed decor piece back into your inventory; answers the inventory after.
   */
  async createWorldDecorRetract(requestParameters: CreateWorldDecorRetractOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldDecorRetractResponse> {
    const response = await this.createWorldDecorRetractRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a direct message to a friend (a mutual follow; never across a block), up to 400 characters, through the world chat guard. 403 when they are not a friend, 429 when sent too quickly.
   */
  async createWorldDmRaw(requestParameters: CreateWorldDmRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldDmResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling createWorldDm.');
    }

    if (requestParameters.createWorldCrewChatRequest === null || requestParameters.createWorldCrewChatRequest === undefined) {
      throw new runtime.RequiredError('createWorldCrewChatRequest','Required parameter requestParameters.createWorldCrewChatRequest was null or undefined when calling createWorldDm.');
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
      path: `/v1/world/dms/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldCrewChatRequestToJSON(requestParameters.createWorldCrewChatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldDmResponseFromJSON(jsonValue));
  }

  /**
   * Send a direct message to a friend (a mutual follow; never across a block), up to 400 characters, through the world chat guard. 403 when they are not a friend, 429 when sent too quickly.
   */
  async createWorldDm(requestParameters: CreateWorldDmRequest, initOverrides?: RequestInit): Promise<CreateWorldDmResponse> {
    const response = await this.createWorldDmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Follow somebody. When they follow you back you are friends (friends-here, invites, messages). Idempotent.
   */
  async createWorldFollowRaw(requestParameters: CreateWorldFollowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldFollowResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling createWorldFollow.');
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
      path: `/v1/world/follows/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldFollowResponseFromJSON(jsonValue));
  }

  /**
   * Follow somebody. When they follow you back you are friends (friends-here, invites, messages). Idempotent.
   */
  async createWorldFollow(requestParameters: CreateWorldFollowRequest, initOverrides?: RequestInit): Promise<CreateWorldFollowResponse> {
    const response = await this.createWorldFollowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * \"Join me\": send one friend (a mutual follow) a notification with a link to the PUBLIC room you name by slug. 404 when they are not a friend or the room is not public; 429 when you invited them in the last minute.
   */
  async createWorldFriendInviteRaw(requestParameters: CreateWorldFriendInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldFriendInviteResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling createWorldFriendInvite.');
    }

    if (requestParameters.createWorldFriendInviteRequest === null || requestParameters.createWorldFriendInviteRequest === undefined) {
      throw new runtime.RequiredError('createWorldFriendInviteRequest','Required parameter requestParameters.createWorldFriendInviteRequest was null or undefined when calling createWorldFriendInvite.');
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
      path: `/v1/world/friends/{userId}/invite`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldFriendInviteRequestToJSON(requestParameters.createWorldFriendInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldFriendInviteResponseFromJSON(jsonValue));
  }

  /**
   * \"Join me\": send one friend (a mutual follow) a notification with a link to the PUBLIC room you name by slug. 404 when they are not a friend or the room is not public; 429 when you invited them in the last minute.
   */
  async createWorldFriendInvite(requestParameters: CreateWorldFriendInviteOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldFriendInviteResponse> {
    const response = await this.createWorldFriendInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit a game package version for review: files as { path, base64 } (game.json, thumb.png, logic/, scene/, audio/, images/). Checked like the CLI, assets quarantined, the entry document dry-run, then reviewed by a person.
   */
  async createWorldGamePackageRaw(requestParameters: CreateWorldGamePackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackageResponse>> {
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
      path: `/v1/world/games/packages`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldGamePackageRequestToJSON(requestParameters.createWorldGamePackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackageResponseFromJSON(jsonValue));
  }

  /**
   * Submit a game package version for review: files as { path, base64 } (game.json, thumb.png, logic/, scene/, audio/, images/). Checked like the CLI, assets quarantined, the entry document dry-run, then reviewed by a person.
   */
  async createWorldGamePackage(requestParameters: CreateWorldGamePackageOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldGamePackageResponse> {
    const response = await this.createWorldGamePackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Validate a game package exactly as a submission is checked (the shared intake report, your version still free) without storing, uploading or queuing anything: world-kit validate for an agent. Same files body as submit.
   */
  async createWorldGamePackageCheckRaw(requestParameters: CreateWorldGamePackageCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackageCheckResponse>> {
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
      path: `/v1/world/games/packages/check`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgCreatorGameRequestToJSON(requestParameters.createTcgCreatorGameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackageCheckResponseFromJSON(jsonValue));
  }

  /**
   * Validate a game package exactly as a submission is checked (the shared intake report, your version still free) without storing, uploading or queuing anything: world-kit validate for an agent. Same files body as submit.
   */
  async createWorldGamePackageCheck(requestParameters: CreateWorldGamePackageCheckRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldGamePackageCheckResponse> {
    const response = await this.createWorldGamePackageCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make an approved version the one every placed copy runs (rollback or roll-forward; running copies restart on it) and list the game again if it was unpublished. Body { version }. Starter seller plan or higher.
   */
  async createWorldGamePackagePublishRaw(requestParameters: CreateWorldGamePackagePublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackagePublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGamePackagePublish.');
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
      path: `/v1/world/games/packages/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldGamePackagePublishRequestToJSON(requestParameters.createWorldGamePackagePublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackagePublishResponseFromJSON(jsonValue));
  }

  /**
   * Make an approved version the one every placed copy runs (rollback or roll-forward; running copies restart on it) and list the game again if it was unpublished. Body { version }. Starter seller plan or higher.
   */
  async createWorldGamePackagePublish(requestParameters: CreateWorldGamePackagePublishOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldGamePackagePublishResponse> {
    const response = await this.createWorldGamePackagePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Restore a deleted Classic game within 30 days (it comes back unpublished).
   */
  async createWorldGamePackageRestoreRaw(requestParameters: CreateWorldGamePackageRestoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackageRestoreResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGamePackageRestore.');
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
      path: `/v1/world/games/packages/{id}/restore`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackageRestoreResponseFromJSON(jsonValue));
  }

  /**
   * Restore a deleted Classic game within 30 days (it comes back unpublished).
   */
  async createWorldGamePackageRestore(requestParameters: CreateWorldGamePackageRestoreRequest, initOverrides?: RequestInit): Promise<CreateWorldGamePackageRestoreResponse> {
    const response = await this.createWorldGamePackageRestoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a Classic game off the Game Directory and the Carnival Plaza launcher, its store off sale. Copies people already placed keep running. Needs no plan: a lapsed creator can always take a game down.
   */
  async createWorldGamePackageUnpublishRaw(requestParameters: CreateWorldGamePackageUnpublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackageUnpublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGamePackageUnpublish.');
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
      path: `/v1/world/games/packages/{id}/unpublish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackageUnpublishResponseFromJSON(jsonValue));
  }

  /**
   * Take a Classic game off the Game Directory and the Carnival Plaza launcher, its store off sale. Copies people already placed keep running. Needs no plan: a lapsed creator can always take a game down.
   */
  async createWorldGamePackageUnpublish(requestParameters: CreateWorldGamePackageUnpublishRequest, initOverrides?: RequestInit): Promise<CreateWorldGamePackageUnpublishResponse> {
    const response = await this.createWorldGamePackageUnpublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a draft version (uploaded with submit: false) to review: the same static check, sandbox dry run and human review as an upload. Starter seller plan or higher.
   */
  async createWorldGamePackageVersionSubmitRaw(requestParameters: CreateWorldGamePackageVersionSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGamePackageVersionSubmitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGamePackageVersionSubmit.');
    }

    if (requestParameters.semver === null || requestParameters.semver === undefined) {
      throw new runtime.RequiredError('semver','Required parameter requestParameters.semver was null or undefined when calling createWorldGamePackageVersionSubmit.');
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
      path: `/v1/world/games/packages/{id}/versions/{semver}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"semver"}}`, encodeURIComponent(String(requestParameters.semver))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGamePackageVersionSubmitResponseFromJSON(jsonValue));
  }

  /**
   * Send a draft version (uploaded with submit: false) to review: the same static check, sandbox dry run and human review as an upload. Starter seller plan or higher.
   */
  async createWorldGamePackageVersionSubmit(requestParameters: CreateWorldGamePackageVersionSubmitRequest, initOverrides?: RequestInit): Promise<CreateWorldGamePackageVersionSubmitResponse> {
    const response = await this.createWorldGamePackageVersionSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rate a game you played, 1 to 5 stars (rating again replaces it). Only players the runner recorded in that game can rate it.
   */
  async createWorldGameRatingRaw(requestParameters: CreateWorldGameRatingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGameRatingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGameRating.');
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
      path: `/v1/world/games/{id}/rating`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldGameRatingRequestToJSON(requestParameters.createWorldGameRatingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGameRatingResponseFromJSON(jsonValue));
  }

  /**
   * Rate a game you played, 1 to 5 stars (rating again replaces it). Only players the runner recorded in that game can rate it.
   */
  async createWorldGameRating(requestParameters: CreateWorldGameRatingOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldGameRatingResponse> {
    const response = await this.createWorldGameRatingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a game: reason broken | unfair | offensive | scam | other, optional detail. Staff review it; the creator is told the reason, never who.
   */
  async createWorldGameReportRaw(requestParameters: CreateWorldGameReportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGameReportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGameReport.');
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
      path: `/v1/world/games/{id}/report`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldGameReportRequestToJSON(requestParameters.createWorldGameReportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGameReportResponseFromJSON(jsonValue));
  }

  /**
   * Report a game: reason broken | unfair | offensive | scam | other, optional detail. Staff review it; the creator is told the reason, never who.
   */
  async createWorldGameReport(requestParameters: CreateWorldGameReportOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldGameReportResponse> {
    const response = await this.createWorldGameReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy an item or pass from a game store: answers a client secret for the payment; the item is yours once it succeeds.
   */
  async createWorldGameStoreCheckoutRaw(requestParameters: CreateWorldGameStoreCheckoutRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGameStoreCheckoutResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldGameStoreCheckout.');
    }

    if (requestParameters.item === null || requestParameters.item === undefined) {
      throw new runtime.RequiredError('item','Required parameter requestParameters.item was null or undefined when calling createWorldGameStoreCheckout.');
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
      path: `/v1/world/games/{id}/store/{item}/checkout`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"item"}}`, encodeURIComponent(String(requestParameters.item))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGameStoreCheckoutResponseFromJSON(jsonValue));
  }

  /**
   * Buy an item or pass from a game store: answers a client secret for the payment; the item is yours once it succeeds.
   */
  async createWorldGameStoreCheckout(requestParameters: CreateWorldGameStoreCheckoutRequest, initOverrides?: RequestInit): Promise<CreateWorldGameStoreCheckoutResponse> {
    const response = await this.createWorldGameStoreCheckoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Grail glints: send the ids on show somewhere (listingIds -- listings.id, inventoryIds, skuIds -- catalogue market SKUs; up to 400 each) and get back data.listingIds / data.inventoryIds / data.skuIds: the ones that are things you already want -- an open bid, a watched or wishlisted listing (or one selling the same SKU), a market watch, or a card your deck is missing. Read-only.
   */
  async createWorldGrailMatchRaw(requestParameters: CreateWorldGrailMatchOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGrailMatchResponse>> {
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
      path: `/v1/world/grails/match`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldGrailMatchRequestToJSON(requestParameters.createWorldGrailMatchRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGrailMatchResponseFromJSON(jsonValue));
  }

  /**
   * Grail glints: send the ids on show somewhere (listingIds -- listings.id, inventoryIds, skuIds -- catalogue market SKUs; up to 400 each) and get back data.listingIds / data.inventoryIds / data.skuIds: the ones that are things you already want -- an open bid, a watched or wishlisted listing (or one selling the same SKU), a market watch, or a card your deck is missing. Read-only.
   */
  async createWorldGrailMatch(requestParameters: CreateWorldGrailMatchOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldGrailMatchResponse> {
    const response = await this.createWorldGrailMatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lend a piece from your vault to this week\'s Hall of Grails exhibition: { vaultItemId, credit: \'name\' | \'anonymous\' }. It shows under your plaque until the exhibition ends; it stays in your vault (still listable and withdrawable), and stops showing if it leaves.
   */
  async createWorldHallLoanRaw(requestParameters: CreateWorldHallLoanOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldHallLoanResponse>> {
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
      path: `/v1/world/hall/loans`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldHallLoanRequestToJSON(requestParameters.createWorldHallLoanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldHallLoanResponseFromJSON(jsonValue));
  }

  /**
   * Lend a piece from your vault to this week\'s Hall of Grails exhibition: { vaultItemId, credit: \'name\' | \'anonymous\' }. It shows under your plaque until the exhibition ends; it stays in your vault (still listable and withdrawable), and stops showing if it leaves.
   */
  async createWorldHallLoan(requestParameters: CreateWorldHallLoanOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldHallLoanResponse> {
    const response = await this.createWorldHallLoanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask a home owner whether they would sell a piece you saw there (an item or a decor piece).
   */
  async createWorldHomeAskRaw(requestParameters: CreateWorldHomeAskOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldHomeAskResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldHomeAsk.');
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
      path: `/v1/world/homes/{slug}/ask`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldHomeAskRequestToJSON(requestParameters.createWorldHomeAskRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldHomeAskResponseFromJSON(jsonValue));
  }

  /**
   * Ask a home owner whether they would sell a piece you saw there (an item or a decor piece).
   */
  async createWorldHomeAsk(requestParameters: CreateWorldHomeAskOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldHomeAskResponse> {
    const response = await this.createWorldHomeAskRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sign a home guestbook (one short line).
   */
  async createWorldHomeGuestbookRaw(requestParameters: CreateWorldHomeGuestbookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldHomeGuestbookResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldHomeGuestbook.');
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
      path: `/v1/world/homes/{slug}/guestbook`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: BodyRequestToJSON(requestParameters.bodyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldHomeGuestbookResponseFromJSON(jsonValue));
  }

  /**
   * Sign a home guestbook (one short line).
   */
  async createWorldHomeGuestbook(requestParameters: CreateWorldHomeGuestbookRequest, initOverrides?: RequestInit): Promise<CreateWorldHomeGuestbookResponse> {
    const response = await this.createWorldHomeGuestbookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a guestbook entry to moderation.
   */
  async createWorldHomeGuestbookReportRaw(requestParameters: CreateWorldHomeGuestbookReportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldGameReportResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldHomeGuestbookReport.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldHomeGuestbookReport.');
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
      path: `/v1/world/homes/{slug}/guestbook/{id}/report`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldHomeGuestbookReportRequestToJSON(requestParameters.createWorldHomeGuestbookReportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldGameReportResponseFromJSON(jsonValue));
  }

  /**
   * Report a guestbook entry to moderation.
   */
  async createWorldHomeGuestbookReport(requestParameters: CreateWorldHomeGuestbookReportOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldGameReportResponse> {
    const response = await this.createWorldHomeGuestbookReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start the Great Hunt this season by reading its first riddle (the Copper key\'s). Idempotent: starting again answers your progress unchanged. Answers the same shape as GET /v1/world/hunt. 409 when no season is running.
   */
  async createWorldHuntStartRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHuntResponse>> {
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
      path: `/v1/world/hunt/start`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHuntResponseFromJSON(jsonValue));
  }

  /**
   * Start the Great Hunt this season by reading its first riddle (the Copper key\'s). Idempotent: starting again answers your progress unchanged. Answers the same shape as GET /v1/world/hunt. 409 when no season is running.
   */
  async createWorldHuntStart(initOverrides?: RequestInit): Promise<GetWorldHuntResponse> {
    const response = await this.createWorldHuntStartRaw(initOverrides);
    return await response.value();
  }

  /**
   * Upload one asset: kind glb (4 MB), wav (4 MB) or png (1 MB), the file as base64; purpose product (your designs, the default) or game (Carnival Studio files such as badge icons). Answers its sha256 and the path to reference from MML.
   */
  async createWorldInteractiveAssetRaw(requestParameters: CreateWorldInteractiveAssetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldInteractiveAssetResponse>> {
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
      path: `/v1/world/interactive/assets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldInteractiveAssetRequestToJSON(requestParameters.createWorldInteractiveAssetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldInteractiveAssetResponseFromJSON(jsonValue));
  }

  /**
   * Upload one asset: kind glb (4 MB), wav (4 MB) or png (1 MB), the file as base64; purpose product (your designs, the default) or game (Carnival Studio files such as badge icons). Answers its sha256 and the path to reference from MML.
   */
  async createWorldInteractiveAsset(requestParameters: CreateWorldInteractiveAssetOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldInteractiveAssetResponse> {
    const response = await this.createWorldInteractiveAssetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create an interactive design: name, footprint (s, m, l or f), optional tint and description, an asking price in COSM base units (a string, six decimals) and optional max supply. Inactive until ops approve a submitted version.
   */
  async createWorldInteractiveDesignRaw(requestParameters: CreateWorldInteractiveDesignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldInteractiveDesignResponse>> {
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
      path: `/v1/world/interactive/designs`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldInteractiveDesignRequestToJSON(requestParameters.createWorldInteractiveDesignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldInteractiveDesignResponseFromJSON(jsonValue));
  }

  /**
   * Create an interactive design: name, footprint (s, m, l or f), optional tint and description, an asking price in COSM base units (a string, six decimals) and optional max supply. Inactive until ops approve a submitted version.
   */
  async createWorldInteractiveDesign(requestParameters: CreateWorldInteractiveDesignOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldInteractiveDesignResponse> {
    const response = await this.createWorldInteractiveDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check the draft: static rules, that every referenced upload exists, and a sandboxed dry run. Budgeted per person.
   */
  async createWorldInteractiveDesignCheckRaw(requestParameters: CreateWorldInteractiveDesignCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldInteractiveDesignCheckResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldInteractiveDesignCheck.');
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
      path: `/v1/world/interactive/designs/{id}/check`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldInteractiveDesignCheckResponseFromJSON(jsonValue));
  }

  /**
   * Check the draft: static rules, that every referenced upload exists, and a sandboxed dry run. Budgeted per person.
   */
  async createWorldInteractiveDesignCheck(requestParameters: CreateWorldInteractiveDesignCheckRequest, initOverrides?: RequestInit): Promise<CreateWorldInteractiveDesignCheckResponse> {
    const response = await this.createWorldInteractiveDesignCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A private preview token for the draft (author only) and the socket path that runs it. Budgeted per person.
   */
  async createWorldInteractiveDesignPreviewRaw(requestParameters: CreateWorldInteractiveDesignPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldInteractiveDesignPreviewResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldInteractiveDesignPreview.');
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
      path: `/v1/world/interactive/designs/{id}/preview`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldInteractiveDesignPreviewResponseFromJSON(jsonValue));
  }

  /**
   * A private preview token for the draft (author only) and the socket path that runs it. Budgeted per person.
   */
  async createWorldInteractiveDesignPreview(requestParameters: CreateWorldInteractiveDesignPreviewRequest, initOverrides?: RequestInit): Promise<CreateWorldInteractiveDesignPreviewResponse> {
    const response = await this.createWorldInteractiveDesignPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Freeze the draft as a new version and send it to ops review. Up to 10 a day.
   */
  async createWorldInteractiveDesignSubmitRaw(requestParameters: CreateWorldInteractiveDesignSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldInteractiveDesignSubmitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldInteractiveDesignSubmit.');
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
      path: `/v1/world/interactive/designs/{id}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldInteractiveDesignSubmitResponseFromJSON(jsonValue));
  }

  /**
   * Freeze the draft as a new version and send it to ops review. Up to 10 a day.
   */
  async createWorldInteractiveDesignSubmit(requestParameters: CreateWorldInteractiveDesignSubmitRequest, initOverrides?: RequestInit): Promise<CreateWorldInteractiveDesignSubmitResponse> {
    const response = await this.createWorldInteractiveDesignSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wipe the stored state of an interactive piece standing in a place you own (a home or your boutique).
   */
  async createWorldInteractiveResetRaw(requestParameters: CreateWorldInteractiveResetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldInteractiveResetResponse>> {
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
      path: `/v1/world/interactive/reset`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldInteractiveResetRequestToJSON(requestParameters.createWorldInteractiveResetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldInteractiveResetResponseFromJSON(jsonValue));
  }

  /**
   * Wipe the stored state of an interactive piece standing in a place you own (a home or your boutique).
   */
  async createWorldInteractiveReset(requestParameters: CreateWorldInteractiveResetOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWorldInteractiveResetResponse> {
    const response = await this.createWorldInteractiveResetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer a price check: your estimate of the item value in CENTS and an optional note. Moves no money; the asker may accept it.
   */
  async createWorldJobAppraisalAnswerRaw(requestParameters: CreateWorldJobAppraisalAnswerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldJobAppraisalAnswerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldJobAppraisalAnswer.');
    }

    if (requestParameters.createWorldJobAppraisalAnswerRequest === null || requestParameters.createWorldJobAppraisalAnswerRequest === undefined) {
      throw new runtime.RequiredError('createWorldJobAppraisalAnswerRequest','Required parameter requestParameters.createWorldJobAppraisalAnswerRequest was null or undefined when calling createWorldJobAppraisalAnswer.');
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
      path: `/v1/world/jobs/appraisals/{id}/answers`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldJobAppraisalAnswerRequestToJSON(requestParameters.createWorldJobAppraisalAnswerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldJobAppraisalAnswerResponseFromJSON(jsonValue));
  }

  /**
   * Answer a price check: your estimate of the item value in CENTS and an optional note. Moves no money; the asker may accept it.
   */
  async createWorldJobAppraisalAnswer(requestParameters: CreateWorldJobAppraisalAnswerOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldJobAppraisalAnswerResponse> {
    const response = await this.createWorldJobAppraisalAnswerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim an open shift. You work it by being in the place while it runs.
   */
  async createWorldJobShiftClaimRaw(requestParameters: CreateWorldJobShiftClaimRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldJobShiftClaimResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldJobShiftClaim.');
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
      path: `/v1/world/jobs/shifts/{id}/claim`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldJobShiftClaimResponseFromJSON(jsonValue));
  }

  /**
   * Claim an open shift. You work it by being in the place while it runs.
   */
  async createWorldJobShiftClaim(requestParameters: CreateWorldJobShiftClaimRequest, initOverrides?: RequestInit): Promise<CreateWorldJobShiftClaimResponse> {
    const response = await this.createWorldJobShiftClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Give a shift you claimed back to the board.
   */
  async createWorldJobShiftReleaseRaw(requestParameters: CreateWorldJobShiftReleaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldJobShiftReleaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldJobShiftRelease.');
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
      path: `/v1/world/jobs/shifts/{id}/release`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldJobShiftReleaseResponseFromJSON(jsonValue));
  }

  /**
   * Give a shift you claimed back to the board.
   */
  async createWorldJobShiftRelease(requestParameters: CreateWorldJobShiftReleaseRequest, initOverrides?: RequestInit): Promise<CreateWorldJobShiftReleaseResponse> {
    const response = await this.createWorldJobShiftReleaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy a plot or a street.
   */
  async createWorldMarketBuyRaw(requestParameters: CreateWorldMarketBuyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMarketBuyResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling createWorldMarketBuy.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldMarketBuy.');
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
      path: `/v1/world/market/{kind}/{id}/buy`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldMarketBuyRequestToJSON(requestParameters.createWorldMarketBuyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMarketBuyResponseFromJSON(jsonValue));
  }

  /**
   * Buy a plot or a street.
   */
  async createWorldMarketBuy(requestParameters: CreateWorldMarketBuyOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldMarketBuyResponse> {
    const response = await this.createWorldMarketBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List a plot for sale or rent, or a street for sale.
   */
  async createWorldMarketListingRaw(requestParameters: CreateWorldMarketListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMarketListingResponse>> {
    if (requestParameters.createWorldMarketListingRequest === null || requestParameters.createWorldMarketListingRequest === undefined) {
      throw new runtime.RequiredError('createWorldMarketListingRequest','Required parameter requestParameters.createWorldMarketListingRequest was null or undefined when calling createWorldMarketListing.');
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
      path: `/v1/world/market/listings`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldMarketListingRequestToJSON(requestParameters.createWorldMarketListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMarketListingResponseFromJSON(jsonValue));
  }

  /**
   * List a plot for sale or rent, or a street for sale.
   */
  async createWorldMarketListing(requestParameters: CreateWorldMarketListingOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldMarketListingResponse> {
    const response = await this.createWorldMarketListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rent a plot offered for lease.
   */
  async createWorldMarketPlotRentRaw(requestParameters: CreateWorldMarketPlotRentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMarketPlotRentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldMarketPlotRent.');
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
      path: `/v1/world/market/plot/{id}/rent`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldMarketBuyRequestToJSON(requestParameters.createWorldMarketBuyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMarketPlotRentResponseFromJSON(jsonValue));
  }

  /**
   * Rent a plot offered for lease.
   */
  async createWorldMarketPlotRent(requestParameters: CreateWorldMarketPlotRentRequest, initOverrides?: RequestInit): Promise<CreateWorldMarketPlotRentResponse> {
    const response = await this.createWorldMarketPlotRentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save what you are wearing now as a named look: { name (1-32 chars), appearance? (skin, hair, hairColour, eyes, build -- unknown keys fall back to the default) }. Each worn thing is recorded as the door it goes back on by; one that no longer traces to something you own is listed in skipped and not saved. 409 when you already keep 6.
   */
  async createWorldOutfitRaw(requestParameters: CreateWorldOutfitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldOutfitResponse>> {
    if (requestParameters.createWorldOutfitRequest === null || requestParameters.createWorldOutfitRequest === undefined) {
      throw new runtime.RequiredError('createWorldOutfitRequest','Required parameter requestParameters.createWorldOutfitRequest was null or undefined when calling createWorldOutfit.');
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
      path: `/v1/world/outfits`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldOutfitRequestToJSON(requestParameters.createWorldOutfitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldOutfitResponseFromJSON(jsonValue));
  }

  /**
   * Save what you are wearing now as a named look: { name (1-32 chars), appearance? (skin, hair, hairColour, eyes, build -- unknown keys fall back to the default) }. Each worn thing is recorded as the door it goes back on by; one that no longer traces to something you own is listed in skipped and not saved. 409 when you already keep 6.
   */
  async createWorldOutfit(requestParameters: CreateWorldOutfitOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldOutfitResponse> {
    const response = await this.createWorldOutfitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Put a saved look on. Every item goes through the same equip as POST /v1/world/avatar/equip, so ownership still holds: something you no longer own is listed in skipped with the reason and not worn. Slots the look left empty are emptied (cleared). Answers the appearance of the look (for your character -- appearance lives on your device), applied, skipped and cleared. Moves no money.
   */
  async createWorldOutfitApplyRaw(requestParameters: CreateWorldOutfitApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldOutfitApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldOutfitApply.');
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
      path: `/v1/world/outfits/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldOutfitApplyResponseFromJSON(jsonValue));
  }

  /**
   * Put a saved look on. Every item goes through the same equip as POST /v1/world/avatar/equip, so ownership still holds: something you no longer own is listed in skipped with the reason and not worn. Slots the look left empty are emptied (cleared). Answers the appearance of the look (for your character -- appearance lives on your device), applied, skipped and cleared. Moves no money.
   */
  async createWorldOutfitApply(requestParameters: CreateWorldOutfitApplyRequest, initOverrides?: RequestInit): Promise<CreateWorldOutfitApplyResponse> {
    const response = await this.createWorldOutfitApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a party with you as leader (up to 8 members).
   */
  async createWorldPartyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBreakResponse>> {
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
      path: `/v1/world/parties`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBreakResponseFromJSON(jsonValue));
  }

  /**
   * Start a party with you as leader (up to 8 members).
   */
  async createWorldParty(initOverrides?: RequestInit): Promise<CreateBreakResponse> {
    const response = await this.createWorldPartyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Say something in your party chat (up to 2000 characters).
   */
  async createWorldPartyChatRaw(requestParameters: CreateWorldPartyChatOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyChat.');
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
      path: `/v1/world/parties/{id}/chat`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPartyChatRequestToJSON(requestParameters.createWorldPartyChatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponseFromJSON(jsonValue));
  }

  /**
   * Say something in your party chat (up to 2000 characters).
   */
  async createWorldPartyChat(requestParameters: CreateWorldPartyChatOperationRequest, initOverrides?: RequestInit): Promise<WorldResponse> {
    const response = await this.createWorldPartyChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite a friend (userId) to your party.
   */
  async createWorldPartyInviteRaw(requestParameters: CreateWorldPartyInviteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyInviteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyInvite.');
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
      path: `/v1/world/parties/{id}/invite`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UserIdRequestToJSON(requestParameters.userIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite a friend (userId) to your party.
   */
  async createWorldPartyInvite(requestParameters: CreateWorldPartyInviteRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyInviteResponse> {
    const response = await this.createWorldPartyInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept a party invite.
   */
  async createWorldPartyInviteAcceptRaw(requestParameters: CreateWorldPartyInviteAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyInviteAcceptResponse>> {
    if (requestParameters.inviteId === null || requestParameters.inviteId === undefined) {
      throw new runtime.RequiredError('inviteId','Required parameter requestParameters.inviteId was null or undefined when calling createWorldPartyInviteAccept.');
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
      path: `/v1/world/parties/invites/{inviteId}/accept`.replace(`{${"inviteId"}}`, encodeURIComponent(String(requestParameters.inviteId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyInviteAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept a party invite.
   */
  async createWorldPartyInviteAccept(requestParameters: CreateWorldPartyInviteAcceptRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyInviteAcceptResponse> {
    const response = await this.createWorldPartyInviteAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a party invite.
   */
  async createWorldPartyInviteDeclineRaw(requestParameters: CreateWorldPartyInviteDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyInviteAcceptResponse>> {
    if (requestParameters.inviteId === null || requestParameters.inviteId === undefined) {
      throw new runtime.RequiredError('inviteId','Required parameter requestParameters.inviteId was null or undefined when calling createWorldPartyInviteDecline.');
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
      path: `/v1/world/parties/invites/{inviteId}/decline`.replace(`{${"inviteId"}}`, encodeURIComponent(String(requestParameters.inviteId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyInviteAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Decline a party invite.
   */
  async createWorldPartyInviteDecline(requestParameters: CreateWorldPartyInviteDeclineRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyInviteAcceptResponse> {
    const response = await this.createWorldPartyInviteDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As leader, remove a member (userId).
   */
  async createWorldPartyKickRaw(requestParameters: CreateWorldPartyKickRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyKickResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyKick.');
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
      path: `/v1/world/parties/{id}/kick`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UserIdRequestToJSON(requestParameters.userIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyKickResponseFromJSON(jsonValue));
  }

  /**
   * As leader, remove a member (userId).
   */
  async createWorldPartyKick(requestParameters: CreateWorldPartyKickRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyKickResponse> {
    const response = await this.createWorldPartyKickRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As leader, pass the lead to a member (userId).
   */
  async createWorldPartyLeaderRaw(requestParameters: CreateWorldPartyLeaderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyLeaderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyLeader.');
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
      path: `/v1/world/parties/{id}/leader`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UserIdRequestToJSON(requestParameters.userIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyLeaderResponseFromJSON(jsonValue));
  }

  /**
   * As leader, pass the lead to a member (userId).
   */
  async createWorldPartyLeader(requestParameters: CreateWorldPartyLeaderRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyLeaderResponse> {
    const response = await this.createWorldPartyLeaderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave your party (the lead passes on if you led it).
   */
  async createWorldPartyLeaveRaw(requestParameters: CreateWorldPartyLeaveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyLeaveResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyLeave.');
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
      path: `/v1/world/parties/{id}/leave`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyLeaveResponseFromJSON(jsonValue));
  }

  /**
   * Leave your party (the lead passes on if you led it).
   */
  async createWorldPartyLeave(requestParameters: CreateWorldPartyLeaveRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyLeaveResponse> {
    const response = await this.createWorldPartyLeaveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a listing (listingId, or its shop slug) to the party wishlist; answers the wishlist.
   */
  async createWorldPartyWishlistRaw(requestParameters: CreateWorldPartyWishlistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyWishlistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyWishlist.');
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
      path: `/v1/world/parties/{id}/wishlist`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPartyWishlistRequestToJSON(requestParameters.createWorldPartyWishlistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyWishlistResponseFromJSON(jsonValue));
  }

  /**
   * Add a listing (listingId, or its shop slug) to the party wishlist; answers the wishlist.
   */
  async createWorldPartyWishlist(requestParameters: CreateWorldPartyWishlistOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyWishlistResponse> {
    const response = await this.createWorldPartyWishlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Thumb a wishlist listing up or down (null clears your vote); answers the wishlist.
   */
  async createWorldPartyWishlistVoteRaw(requestParameters: CreateWorldPartyWishlistVoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyWishlistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldPartyWishlistVote.');
    }

    if (requestParameters.listingId === null || requestParameters.listingId === undefined) {
      throw new runtime.RequiredError('listingId','Required parameter requestParameters.listingId was null or undefined when calling createWorldPartyWishlistVote.');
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
      path: `/v1/world/parties/{id}/wishlist/{listingId}/vote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"listingId"}}`, encodeURIComponent(String(requestParameters.listingId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyWishlistResponseFromJSON(jsonValue));
  }

  /**
   * Thumb a wishlist listing up or down (null clears your vote); answers the wishlist.
   */
  async createWorldPartyWishlistVote(requestParameters: CreateWorldPartyWishlistVoteRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyWishlistResponse> {
    const response = await this.createWorldPartyWishlistVoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tell a room owner you would buy one of their items (once per person per item; they see the count). Moves no money.
   */
  async createWorldPlaceItemWantRaw(requestParameters: CreateWorldPlaceItemWantRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPlaceItemWantResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldPlaceItemWant.');
    }

    if (requestParameters.itemId === null || requestParameters.itemId === undefined) {
      throw new runtime.RequiredError('itemId','Required parameter requestParameters.itemId was null or undefined when calling createWorldPlaceItemWant.');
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
      path: `/v1/world/places/{slug}/items/{itemId}/want`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"itemId"}}`, encodeURIComponent(String(requestParameters.itemId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPlaceItemWantResponseFromJSON(jsonValue));
  }

  /**
   * Tell a room owner you would buy one of their items (once per person per item; they see the count). Moves no money.
   */
  async createWorldPlaceItemWant(requestParameters: CreateWorldPlaceItemWantRequest, initOverrides?: RequestInit): Promise<CreateWorldPlaceItemWantResponse> {
    const response = await this.createWorldPlaceItemWantRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A presigned upload for a plot\'s photo (WebP/PNG/JPEG, up to 4 MB): PUT the image to uploadUrl with the same Content-Type and exact Content-Length, then store publicUrl with PUT .../photo.
   */
  async createWorldPropertyPlotPhotoUploadUrlRaw(requestParameters: CreateWorldPropertyPlotPhotoUploadUrlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPropertyPlotPhotoUploadUrlResponse>> {
    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling createWorldPropertyPlotPhotoUploadUrl.');
    }

    if (requestParameters.createWorldPropertyPlotPhotoUploadUrlRequest === null || requestParameters.createWorldPropertyPlotPhotoUploadUrlRequest === undefined) {
      throw new runtime.RequiredError('createWorldPropertyPlotPhotoUploadUrlRequest','Required parameter requestParameters.createWorldPropertyPlotPhotoUploadUrlRequest was null or undefined when calling createWorldPropertyPlotPhotoUploadUrl.');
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
      path: `/v1/world/property/plots/{plotId}/photo/upload-url`.replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPropertyPlotPhotoUploadUrlRequestToJSON(requestParameters.createWorldPropertyPlotPhotoUploadUrlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPropertyPlotPhotoUploadUrlResponseFromJSON(jsonValue));
  }

  /**
   * A presigned upload for a plot\'s photo (WebP/PNG/JPEG, up to 4 MB): PUT the image to uploadUrl with the same Content-Type and exact Content-Length, then store publicUrl with PUT .../photo.
   */
  async createWorldPropertyPlotPhotoUploadUrl(requestParameters: CreateWorldPropertyPlotPhotoUploadUrlOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldPropertyPlotPhotoUploadUrlResponse> {
    const response = await this.createWorldPropertyPlotPhotoUploadUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stand one of your showrooms on a plot you own or rent.
   */
  async createWorldPropertyPlotShowroomRaw(requestParameters: CreateWorldPropertyPlotShowroomOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPropertyPlotShowroomResponse>> {
    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling createWorldPropertyPlotShowroom.');
    }

    if (requestParameters.createWorldPropertyPlotShowroomRequest === null || requestParameters.createWorldPropertyPlotShowroomRequest === undefined) {
      throw new runtime.RequiredError('createWorldPropertyPlotShowroomRequest','Required parameter requestParameters.createWorldPropertyPlotShowroomRequest was null or undefined when calling createWorldPropertyPlotShowroom.');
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
      path: `/v1/world/property/plots/{plotId}/showroom`.replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPropertyPlotShowroomRequestToJSON(requestParameters.createWorldPropertyPlotShowroomRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPropertyPlotShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Stand one of your showrooms on a plot you own or rent.
   */
  async createWorldPropertyPlotShowroom(requestParameters: CreateWorldPropertyPlotShowroomOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldPropertyPlotShowroomResponse> {
    const response = await this.createWorldPropertyPlotShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ban someone owner-wide or from one showroom.
   */
  async createWorldPropertyTrespassedRaw(requestParameters: CreateWorldPropertyTrespassedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPropertyTrespassedResponse>> {
    if (requestParameters.createWorldPropertyTrespassedRequest === null || requestParameters.createWorldPropertyTrespassedRequest === undefined) {
      throw new runtime.RequiredError('createWorldPropertyTrespassedRequest','Required parameter requestParameters.createWorldPropertyTrespassedRequest was null or undefined when calling createWorldPropertyTrespassed.');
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
      path: `/v1/world/property/trespassed`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPropertyTrespassedRequestToJSON(requestParameters.createWorldPropertyTrespassedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPropertyTrespassedResponseFromJSON(jsonValue));
  }

  /**
   * Ban someone owner-wide or from one showroom.
   */
  async createWorldPropertyTrespassed(requestParameters: CreateWorldPropertyTrespassedOperationRequest, initOverrides?: RequestInit): Promise<ListWorldPropertyTrespassedResponse> {
    const response = await this.createWorldPropertyTrespassedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a Space (sellers only, at most two): slug, name, venue, optional membership and about.
   */
  async createWorldSpaceRaw(requestParameters: CreateWorldSpaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceResponse>> {
    if (requestParameters.createWorldSpaceRequest === null || requestParameters.createWorldSpaceRequest === undefined) {
      throw new runtime.RequiredError('createWorldSpaceRequest','Required parameter requestParameters.createWorldSpaceRequest was null or undefined when calling createWorldSpace.');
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
      path: `/v1/world/spaces`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldSpaceRequestToJSON(requestParameters.createWorldSpaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceResponseFromJSON(jsonValue));
  }

  /**
   * Open a Space (sellers only, at most two): slug, name, venue, optional membership and about.
   */
  async createWorldSpace(requestParameters: CreateWorldSpaceOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceResponse> {
    const response = await this.createWorldSpaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host or co-host, put an event on: title, kind, optional about, ISO start and end with offset.
   */
  async createWorldSpaceEventRaw(requestParameters: CreateWorldSpaceEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceEventResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceEvent.');
    }

    if (requestParameters.createWorldSpaceEventRequest === null || requestParameters.createWorldSpaceEventRequest === undefined) {
      throw new runtime.RequiredError('createWorldSpaceEventRequest','Required parameter requestParameters.createWorldSpaceEventRequest was null or undefined when calling createWorldSpaceEvent.');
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
      path: `/v1/world/spaces/{slug}/events`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldSpaceEventRequestToJSON(requestParameters.createWorldSpaceEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceEventResponseFromJSON(jsonValue));
  }

  /**
   * As host or co-host, put an event on: title, kind, optional about, ISO start and end with offset.
   */
  async createWorldSpaceEvent(requestParameters: CreateWorldSpaceEventOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceEventResponse> {
    const response = await this.createWorldSpaceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say whether you are going to an event.
   */
  async createWorldSpaceEventRsvpRaw(requestParameters: CreateWorldSpaceEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceEventRsvpResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceEventRsvp.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldSpaceEventRsvp.');
    }

    if (requestParameters.createWorldSpaceEventRsvpRequest === null || requestParameters.createWorldSpaceEventRsvpRequest === undefined) {
      throw new runtime.RequiredError('createWorldSpaceEventRsvpRequest','Required parameter requestParameters.createWorldSpaceEventRsvpRequest was null or undefined when calling createWorldSpaceEventRsvp.');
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
      path: `/v1/world/spaces/{slug}/events/{id}/rsvp`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldSpaceEventRsvpRequestToJSON(requestParameters.createWorldSpaceEventRsvpRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceEventRsvpResponseFromJSON(jsonValue));
  }

  /**
   * Say whether you are going to an event.
   */
  async createWorldSpaceEventRsvp(requestParameters: CreateWorldSpaceEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceEventRsvpResponse> {
    const response = await this.createWorldSpaceEventRsvpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite somebody (userId) to a Space.
   */
  async createWorldSpaceInviteRaw(requestParameters: CreateWorldSpaceInviteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceInviteResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceInvite.');
    }

    if (requestParameters.userIdRequest === null || requestParameters.userIdRequest === undefined) {
      throw new runtime.RequiredError('userIdRequest','Required parameter requestParameters.userIdRequest was null or undefined when calling createWorldSpaceInvite.');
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
      path: `/v1/world/spaces/{slug}/invite`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UserIdRequestToJSON(requestParameters.userIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite somebody (userId) to a Space.
   */
  async createWorldSpaceInvite(requestParameters: CreateWorldSpaceInviteRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceInviteResponse> {
    const response = await this.createWorldSpaceInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join a Space, or ask to when it is request-only.
   */
  async createWorldSpaceJoinRaw(requestParameters: CreateWorldSpaceJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceJoinResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceJoin.');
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
      path: `/v1/world/spaces/{slug}/join`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a Space, or ask to when it is request-only.
   */
  async createWorldSpaceJoin(requestParameters: CreateWorldSpaceJoinRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceJoinResponse> {
    const response = await this.createWorldSpaceJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a Space.
   */
  async createWorldSpaceLeaveRaw(requestParameters: CreateWorldSpaceLeaveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCrewLeaveResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceLeave.');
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
      path: `/v1/world/spaces/{slug}/leave`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCrewLeaveResponseFromJSON(jsonValue));
  }

  /**
   * Leave a Space.
   */
  async createWorldSpaceLeave(requestParameters: CreateWorldSpaceLeaveRequest, initOverrides?: RequestInit): Promise<CreateWorldCrewLeaveResponse> {
    const response = await this.createWorldSpaceLeaveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host or co-host, accept or turn down a request to join.
   */
  async createWorldSpaceRequestByUserIdRaw(requestParameters: CreateWorldSpaceRequestByUserIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceRequestByUserIdResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceRequestByUserId.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling createWorldSpaceRequestByUserId.');
    }

    if (requestParameters.createWorldSpaceRequestByUserIdRequest === null || requestParameters.createWorldSpaceRequestByUserIdRequest === undefined) {
      throw new runtime.RequiredError('createWorldSpaceRequestByUserIdRequest','Required parameter requestParameters.createWorldSpaceRequestByUserIdRequest was null or undefined when calling createWorldSpaceRequestByUserId.');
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
      path: `/v1/world/spaces/{slug}/requests/{userId}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldSpaceRequestByUserIdRequestToJSON(requestParameters.createWorldSpaceRequestByUserIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceRequestByUserIdResponseFromJSON(jsonValue));
  }

  /**
   * As host or co-host, accept or turn down a request to join.
   */
  async createWorldSpaceRequestByUserId(requestParameters: CreateWorldSpaceRequestByUserIdOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceRequestByUserIdResponse> {
    const response = await this.createWorldSpaceRequestByUserIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host, make a member a co-host or back to a member.
   */
  async createWorldSpaceRoleRaw(requestParameters: CreateWorldSpaceRoleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceRoleResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createWorldSpaceRole.');
    }

    if (requestParameters.createWorldSpaceRoleRequest === null || requestParameters.createWorldSpaceRoleRequest === undefined) {
      throw new runtime.RequiredError('createWorldSpaceRoleRequest','Required parameter requestParameters.createWorldSpaceRoleRequest was null or undefined when calling createWorldSpaceRole.');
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
      path: `/v1/world/spaces/{slug}/role`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldSpaceRoleRequestToJSON(requestParameters.createWorldSpaceRoleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceRoleResponseFromJSON(jsonValue));
  }

  /**
   * As host, make a member a co-host or back to a member.
   */
  async createWorldSpaceRole(requestParameters: CreateWorldSpaceRoleOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceRoleResponse> {
    const response = await this.createWorldSpaceRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept or decline an application.
   */
  async createWorldStaffApplicationDecideRaw(requestParameters: CreateWorldStaffApplicationDecideOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldStaffApplicationDecideResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldStaffApplicationDecide.');
    }

    if (requestParameters.createWorldStaffApplicationDecideRequest === null || requestParameters.createWorldStaffApplicationDecideRequest === undefined) {
      throw new runtime.RequiredError('createWorldStaffApplicationDecideRequest','Required parameter requestParameters.createWorldStaffApplicationDecideRequest was null or undefined when calling createWorldStaffApplicationDecide.');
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
      path: `/v1/world/staff/applications/{id}/decide`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStaffApplicationDecideRequestToJSON(requestParameters.createWorldStaffApplicationDecideRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldStaffApplicationDecideResponseFromJSON(jsonValue));
  }

  /**
   * Accept or decline an application.
   */
  async createWorldStaffApplicationDecide(requestParameters: CreateWorldStaffApplicationDecideOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldStaffApplicationDecideResponse> {
    const response = await this.createWorldStaffApplicationDecideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rate the worker of one of your seats.
   */
  async createWorldStaffAssignmentRateWorkerRaw(requestParameters: CreateWorldStaffAssignmentRateWorkerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldStaffAssignmentRateWorkerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldStaffAssignmentRateWorker.');
    }

    if (requestParameters.createWorldStaffAssignmentRateWorkerRequest === null || requestParameters.createWorldStaffAssignmentRateWorkerRequest === undefined) {
      throw new runtime.RequiredError('createWorldStaffAssignmentRateWorkerRequest','Required parameter requestParameters.createWorldStaffAssignmentRateWorkerRequest was null or undefined when calling createWorldStaffAssignmentRateWorker.');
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
      path: `/v1/world/staff/assignments/{id}/rate-worker`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStaffAssignmentRateWorkerRequestToJSON(requestParameters.createWorldStaffAssignmentRateWorkerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldStaffAssignmentRateWorkerResponseFromJSON(jsonValue));
  }

  /**
   * Rate the worker of one of your seats.
   */
  async createWorldStaffAssignmentRateWorker(requestParameters: CreateWorldStaffAssignmentRateWorkerOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldStaffAssignmentRateWorkerResponse> {
    const response = await this.createWorldStaffAssignmentRateWorkerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Post a job: a showroom, stall or convention, pay, recurrence and rules.
   */
  async createWorldStaffPostingRaw(requestParameters: CreateWorldStaffPostingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldStaffPostingResponse>> {
    if (requestParameters.createWorldStaffPostingRequest === null || requestParameters.createWorldStaffPostingRequest === undefined) {
      throw new runtime.RequiredError('createWorldStaffPostingRequest','Required parameter requestParameters.createWorldStaffPostingRequest was null or undefined when calling createWorldStaffPosting.');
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
      path: `/v1/world/staff/postings`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStaffPostingRequestToJSON(requestParameters.createWorldStaffPostingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldStaffPostingResponseFromJSON(jsonValue));
  }

  /**
   * Post a job: a showroom, stall or convention, pay, recurrence and rules.
   */
  async createWorldStaffPosting(requestParameters: CreateWorldStaffPostingOperationRequest, initOverrides?: RequestInit): Promise<WorldStaffPostingResponse> {
    const response = await this.createWorldStaffPostingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open, pause or close a posting.
   */
  async createWorldStaffPostingStatusRaw(requestParameters: CreateWorldStaffPostingStatusOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldStaffPostingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldStaffPostingStatus.');
    }

    if (requestParameters.createWorldStaffPostingStatusRequest === null || requestParameters.createWorldStaffPostingStatusRequest === undefined) {
      throw new runtime.RequiredError('createWorldStaffPostingStatusRequest','Required parameter requestParameters.createWorldStaffPostingStatusRequest was null or undefined when calling createWorldStaffPostingStatus.');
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
      path: `/v1/world/staff/postings/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStaffPostingStatusRequestToJSON(requestParameters.createWorldStaffPostingStatusRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldStaffPostingResponseFromJSON(jsonValue));
  }

  /**
   * Open, pause or close a posting.
   */
  async createWorldStaffPostingStatus(requestParameters: CreateWorldStaffPostingStatusOperationRequest, initOverrides?: RequestInit): Promise<WorldStaffPostingResponse> {
    const response = await this.createWorldStaffPostingStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay your store\'s street upkeep forward.
   */
  async createWorldStreetOwnedUpkeepPayRaw(requestParameters: CreateWorldStreetOwnedUpkeepPayOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldStreetOwnedUpkeepPayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldStreetOwnedUpkeepPay.');
    }

    if (requestParameters.createWorldStreetOwnedUpkeepPayRequest === null || requestParameters.createWorldStreetOwnedUpkeepPayRequest === undefined) {
      throw new runtime.RequiredError('createWorldStreetOwnedUpkeepPayRequest','Required parameter requestParameters.createWorldStreetOwnedUpkeepPayRequest was null or undefined when calling createWorldStreetOwnedUpkeepPay.');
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
      path: `/v1/world/streets/owned/{id}/upkeep/pay`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStreetOwnedUpkeepPayRequestToJSON(requestParameters.createWorldStreetOwnedUpkeepPayRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldStreetOwnedUpkeepPayResponseFromJSON(jsonValue));
  }

  /**
   * Pay your store\'s street upkeep forward.
   */
  async createWorldStreetOwnedUpkeepPay(requestParameters: CreateWorldStreetOwnedUpkeepPayOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldStreetOwnedUpkeepPayResponse> {
    const response = await this.createWorldStreetOwnedUpkeepPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a hall rental: the whole rent back until 7 days before the first day, nothing after.
   */
  async createWorldVenueBookingCancelRaw(requestParameters: CreateWorldVenueBookingCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldVenueBookingCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldVenueBookingCancel.');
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
      path: `/v1/world/venue-bookings/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldVenueBookingCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a hall rental: the whole rent back until 7 days before the first day, nothing after.
   */
  async createWorldVenueBookingCancel(requestParameters: CreateWorldVenueBookingCancelRequest, initOverrides?: RequestInit): Promise<CreateWorldVenueBookingCancelResponse> {
    const response = await this.createWorldVenueBookingCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rate the employer of a public-job shift you worked: paid on time, job as described, conduct.
   */
  async createWorldWorkAssignmentRateEmployerRaw(requestParameters: CreateWorldWorkAssignmentRateEmployerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldStaffAssignmentRateWorkerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldWorkAssignmentRateEmployer.');
    }

    if (requestParameters.createWorldWorkAssignmentRateEmployerRequest === null || requestParameters.createWorldWorkAssignmentRateEmployerRequest === undefined) {
      throw new runtime.RequiredError('createWorldWorkAssignmentRateEmployerRequest','Required parameter requestParameters.createWorldWorkAssignmentRateEmployerRequest was null or undefined when calling createWorldWorkAssignmentRateEmployer.');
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
      path: `/v1/world/work/assignments/{id}/rate-employer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldWorkAssignmentRateEmployerRequestToJSON(requestParameters.createWorldWorkAssignmentRateEmployerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldStaffAssignmentRateWorkerResponseFromJSON(jsonValue));
  }

  /**
   * Rate the employer of a public-job shift you worked: paid on time, job as described, conduct.
   */
  async createWorldWorkAssignmentRateEmployer(requestParameters: CreateWorldWorkAssignmentRateEmployerOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldStaffAssignmentRateWorkerResponse> {
    const response = await this.createWorldWorkAssignmentRateEmployerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply for a job.
   */
  async createWorldWorkPostingApplyRaw(requestParameters: CreateWorldWorkPostingApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldWorkPostingApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldWorkPostingApply.');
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
      path: `/v1/world/work/postings/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVideoRequestDeclineRequestToJSON(requestParameters.createVideoRequestDeclineRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldWorkPostingApplyResponseFromJSON(jsonValue));
  }

  /**
   * Apply for a job.
   */
  async createWorldWorkPostingApply(requestParameters: CreateWorldWorkPostingApplyRequest, initOverrides?: RequestInit): Promise<CreateWorldWorkPostingApplyResponse> {
    const response = await this.createWorldWorkPostingApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Archive a showroom: private, off its plots, billing stopped. Never deletes; the primary cannot be archived (409 showroom_primary).
   */
  async deleteShowroomRaw(requestParameters: DeleteShowroomRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteShowroomResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteShowroom.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Archive a showroom: private, off its plots, billing stopped. Never deletes; the primary cannot be archived (409 showroom_primary).
   */
  async deleteShowroom(requestParameters: DeleteShowroomRequest, initOverrides?: RequestInit): Promise<DeleteShowroomResponse> {
    const response = await this.deleteShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a showroom off a plot (the plot stays yours).
   */
  async deleteShowroomPlacementRaw(requestParameters: DeleteShowroomPlacementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateShowroomPlacementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteShowroomPlacement.');
    }

    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling deleteShowroomPlacement.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms/{id}/placement/{plotId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateShowroomPlacementResponseFromJSON(jsonValue));
  }

  /**
   * Take a showroom off a plot (the plot stays yours).
   */
  async deleteShowroomPlacement(requestParameters: DeleteShowroomPlacementRequest, initOverrides?: RequestInit): Promise<CreateShowroomPlacementResponse> {
    const response = await this.deleteShowroomPlacementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take somebody\'s access to your room away, or kill an invite nobody has used yet.
   */
  async deleteSpatialSceneGrantRaw(requestParameters: DeleteSpatialSceneGrantRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSpatialSceneGrant.');
    }

    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling deleteSpatialSceneGrant.');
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
      path: `/v1/spatial/scenes/{id}/grants/{grantId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Take somebody\'s access to your room away, or kill an invite nobody has used yet.
   */
  async deleteSpatialSceneGrant(requestParameters: DeleteSpatialSceneGrantRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteSpatialSceneGrantRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove units (by id, up to 500) from one of your warehouse rooms.
   */
  async deleteSpatialSceneNodeRaw(requestParameters: DeleteSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneNodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSpatialSceneNode.');
    }

    if (requestParameters.deleteSpatialSceneNodeRequest === null || requestParameters.deleteSpatialSceneNodeRequest === undefined) {
      throw new runtime.RequiredError('deleteSpatialSceneNodeRequest','Required parameter requestParameters.deleteSpatialSceneNodeRequest was null or undefined when calling deleteSpatialSceneNode.');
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
      path: `/v1/spatial/scenes/{id}/nodes`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteSpatialSceneNodeRequestToJSON(requestParameters.deleteSpatialSceneNodeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneNodeResponseFromJSON(jsonValue));
  }

  /**
   * Remove units (by id, up to 500) from one of your warehouse rooms.
   */
  async deleteSpatialSceneNode(requestParameters: DeleteSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneNodeResponse> {
    const response = await this.deleteSpatialSceneNodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take an inventory item (or unit) off its rack.
   */
  async deleteSpatialSceneWarehouseStockRaw(requestParameters: DeleteSpatialSceneWarehouseStockOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSpatialSceneWarehouseStock.');
    }

    if (requestParameters.deleteSpatialSceneWarehouseStockRequest === null || requestParameters.deleteSpatialSceneWarehouseStockRequest === undefined) {
      throw new runtime.RequiredError('deleteSpatialSceneWarehouseStockRequest','Required parameter requestParameters.deleteSpatialSceneWarehouseStockRequest was null or undefined when calling deleteSpatialSceneWarehouseStock.');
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
      path: `/v1/spatial/scenes/{id}/warehouse/stock`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteSpatialSceneWarehouseStockRequestToJSON(requestParameters.deleteSpatialSceneWarehouseStockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Take an inventory item (or unit) off its rack.
   */
  async deleteSpatialSceneWarehouseStock(requestParameters: DeleteSpatialSceneWarehouseStockOperationRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteSpatialSceneWarehouseStockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw a street request you made that has not been founded yet.
   */
  async deleteSpatialStreetRequestRaw(requestParameters: DeleteSpatialStreetRequestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDaoProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSpatialStreetRequest.');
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
      path: `/v1/spatial/streets/requests/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDaoProposalResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw a street request you made that has not been founded yet.
   */
  async deleteSpatialStreetRequest(requestParameters: DeleteSpatialStreetRequestRequest, initOverrides?: RequestInit): Promise<DeleteDaoProposalResponse> {
    const response = await this.deleteSpatialStreetRequestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Unblock somebody (by the block id from GET /v1/world/blocks).
   */
  async deleteWorldBlockRaw(requestParameters: DeleteWorldBlockRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldBlockResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldBlock.');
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
      path: `/v1/world/blocks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldBlockResponseFromJSON(jsonValue));
  }

  /**
   * Unblock somebody (by the block id from GET /v1/world/blocks).
   */
  async deleteWorldBlock(requestParameters: DeleteWorldBlockRequest, initOverrides?: RequestInit): Promise<DeleteWorldBlockResponse> {
    const response = await this.deleteWorldBlockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw your declaration for a collection.
   */
  async deleteWorldCollectionCapabilityRaw(requestParameters: DeleteWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling deleteWorldCollectionCapability.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling deleteWorldCollectionCapability.');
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
      path: `/v1/world/collections/{chain}/{contract}/capabilities`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Withdraw your declaration for a collection.
   */
  async deleteWorldCollectionCapability(requestParameters: DeleteWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteWorldCollectionCapabilityRaw(requestParameters, initOverrides);
  }

  /**
   * Unfollow somebody. Idempotent.
   */
  async deleteWorldFollowRaw(requestParameters: DeleteWorldFollowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldFollowResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteWorldFollow.');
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
      path: `/v1/world/follows/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldFollowResponseFromJSON(jsonValue));
  }

  /**
   * Unfollow somebody. Idempotent.
   */
  async deleteWorldFollow(requestParameters: DeleteWorldFollowRequest, initOverrides?: RequestInit): Promise<CreateWorldFollowResponse> {
    const response = await this.deleteWorldFollowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a Classic game: unpublished, then a tombstone restorable for 30 days.
   */
  async deleteWorldGamePackageRaw(requestParameters: DeleteWorldGamePackageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldGamePackageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldGamePackage.');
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
      path: `/v1/world/games/packages/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteWorldExperienceRequestToJSON(requestParameters.deleteWorldExperienceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldGamePackageResponseFromJSON(jsonValue));
  }

  /**
   * Delete a Classic game: unpublished, then a tombstone restorable for 30 days.
   */
  async deleteWorldGamePackage(requestParameters: DeleteWorldGamePackageRequest, initOverrides?: RequestInit): Promise<DeleteWorldGamePackageResponse> {
    const response = await this.deleteWorldGamePackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take one of your loans off show in the Hall of Grails.
   */
  async deleteWorldHallLoanRaw(requestParameters: DeleteWorldHallLoanRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBreakResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldHallLoan.');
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
      path: `/v1/world/hall/loans/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBreakResponseFromJSON(jsonValue));
  }

  /**
   * Take one of your loans off show in the Hall of Grails.
   */
  async deleteWorldHallLoan(requestParameters: DeleteWorldHallLoanRequest, initOverrides?: RequestInit): Promise<CreateBreakResponse> {
    const response = await this.deleteWorldHallLoanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As the home owner, hide a guestbook entry.
   */
  async deleteWorldHomeGuestbookRaw(requestParameters: DeleteWorldHomeGuestbookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldHomeGuestbookResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteWorldHomeGuestbook.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldHomeGuestbook.');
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
      path: `/v1/world/homes/{slug}/guestbook/{id}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldHomeGuestbookResponseFromJSON(jsonValue));
  }

  /**
   * As the home owner, hide a guestbook entry.
   */
  async deleteWorldHomeGuestbook(requestParameters: DeleteWorldHomeGuestbookRequest, initOverrides?: RequestInit): Promise<DeleteWorldHomeGuestbookResponse> {
    const response = await this.deleteWorldHomeGuestbookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a draft design, or archive a submitted one (off sale; owned copies keep working).
   */
  async deleteWorldInteractiveDesignRaw(requestParameters: DeleteWorldInteractiveDesignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldInteractiveDesignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldInteractiveDesign.');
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
      path: `/v1/world/interactive/designs/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldInteractiveDesignResponseFromJSON(jsonValue));
  }

  /**
   * Delete a draft design, or archive a submitted one (off sale; owned copies keep working).
   */
  async deleteWorldInteractiveDesign(requestParameters: DeleteWorldInteractiveDesignRequest, initOverrides?: RequestInit): Promise<DeleteWorldInteractiveDesignResponse> {
    const response = await this.deleteWorldInteractiveDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a shift you posted that nobody has worked yet.
   */
  async deleteWorldJobShiftRaw(requestParameters: DeleteWorldJobShiftRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldJobShiftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldJobShift.');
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
      path: `/v1/world/jobs/shifts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldJobShiftResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a shift you posted that nobody has worked yet.
   */
  async deleteWorldJobShift(requestParameters: DeleteWorldJobShiftRequest, initOverrides?: RequestInit): Promise<DeleteWorldJobShiftResponse> {
    const response = await this.deleteWorldJobShiftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw a plot or street from the Market.
   */
  async deleteWorldMarketListingRaw(requestParameters: DeleteWorldMarketListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldMarketListingResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling deleteWorldMarketListing.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldMarketListing.');
    }

    if (requestParameters.mode === null || requestParameters.mode === undefined) {
      throw new runtime.RequiredError('mode','Required parameter requestParameters.mode was null or undefined when calling deleteWorldMarketListing.');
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
      path: `/v1/world/market/listings/{kind}/{id}/{mode}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"mode"}}`, encodeURIComponent(String(requestParameters.mode))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldMarketListingResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw a plot or street from the Market.
   */
  async deleteWorldMarketListing(requestParameters: DeleteWorldMarketListingRequest, initOverrides?: RequestInit): Promise<DeleteWorldMarketListingResponse> {
    const response = await this.deleteWorldMarketListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a saved look. 404 when it is not yours.
   */
  async deleteWorldOutfitRaw(requestParameters: DeleteWorldOutfitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldOutfitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldOutfit.');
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
      path: `/v1/world/outfits/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldOutfitResponseFromJSON(jsonValue));
  }

  /**
   * Delete a saved look. 404 when it is not yours.
   */
  async deleteWorldOutfit(requestParameters: DeleteWorldOutfitRequest, initOverrides?: RequestInit): Promise<DeleteWorldOutfitResponse> {
    const response = await this.deleteWorldOutfitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a listing you added off the party wishlist; answers the wishlist.
   */
  async deleteWorldPartyWishlistRaw(requestParameters: DeleteWorldPartyWishlistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyWishlistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldPartyWishlist.');
    }

    if (requestParameters.listingId === null || requestParameters.listingId === undefined) {
      throw new runtime.RequiredError('listingId','Required parameter requestParameters.listingId was null or undefined when calling deleteWorldPartyWishlist.');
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
      path: `/v1/world/parties/{id}/wishlist/{listingId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"listingId"}}`, encodeURIComponent(String(requestParameters.listingId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyWishlistResponseFromJSON(jsonValue));
  }

  /**
   * Take a listing you added off the party wishlist; answers the wishlist.
   */
  async deleteWorldPartyWishlist(requestParameters: DeleteWorldPartyWishlistRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyWishlistResponse> {
    const response = await this.deleteWorldPartyWishlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lift a ban from a place you own; they can walk in again right away.
   */
  async deleteWorldPlaceBanRaw(requestParameters: DeleteWorldPlaceBanRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldPlaceBanResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteWorldPlaceBan.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteWorldPlaceBan.');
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
      path: `/v1/world/places/{slug}/bans/{userId}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldPlaceBanResponseFromJSON(jsonValue));
  }

  /**
   * Lift a ban from a place you own; they can walk in again right away.
   */
  async deleteWorldPlaceBan(requestParameters: DeleteWorldPlaceBanRequest, initOverrides?: RequestInit): Promise<DeleteWorldPlaceBanResponse> {
    const response = await this.deleteWorldPlaceBanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take the showroom off a plot.
   */
  async deleteWorldPropertyPlotShowroomRaw(requestParameters: DeleteWorldPropertyPlotShowroomRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldPropertyPlotShowroomResponse>> {
    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling deleteWorldPropertyPlotShowroom.');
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
      path: `/v1/world/property/plots/{plotId}/showroom`.replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldPropertyPlotShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Take the showroom off a plot.
   */
  async deleteWorldPropertyPlotShowroom(requestParameters: DeleteWorldPropertyPlotShowroomRequest, initOverrides?: RequestInit): Promise<DeleteWorldPropertyPlotShowroomResponse> {
    const response = await this.deleteWorldPropertyPlotShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lift a ban.
   */
  async deleteWorldPropertyTrespassedRaw(requestParameters: DeleteWorldPropertyTrespassedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteWorldPropertyTrespassed.');
    }

    if (requestParameters.place === null || requestParameters.place === undefined) {
      throw new runtime.RequiredError('place','Required parameter requestParameters.place was null or undefined when calling deleteWorldPropertyTrespassed.');
    }

    const queryParameters: any = {};

    if (requestParameters.place !== undefined) {
      queryParameters['place'] = requestParameters.place;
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
      path: `/v1/world/property/trespassed/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Lift a ban.
   */
  async deleteWorldPropertyTrespassed(requestParameters: DeleteWorldPropertyTrespassedRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldPropertyTrespassedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host, close a Space.
   */
  async deleteWorldSpaceRaw(requestParameters: DeleteWorldSpaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldSpaceResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteWorldSpace.');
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
      path: `/v1/world/spaces/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldSpaceResponseFromJSON(jsonValue));
  }

  /**
   * As host, close a Space.
   */
  async deleteWorldSpace(requestParameters: DeleteWorldSpaceRequest, initOverrides?: RequestInit): Promise<DeleteWorldSpaceResponse> {
    const response = await this.deleteWorldSpaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host or co-host, cancel an event.
   */
  async deleteWorldSpaceEventRaw(requestParameters: DeleteWorldSpaceEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldJobShiftResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteWorldSpaceEvent.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldSpaceEvent.');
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
      path: `/v1/world/spaces/{slug}/events/{id}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldJobShiftResponseFromJSON(jsonValue));
  }

  /**
   * As host or co-host, cancel an event.
   */
  async deleteWorldSpaceEvent(requestParameters: DeleteWorldSpaceEventRequest, initOverrides?: RequestInit): Promise<DeleteWorldJobShiftResponse> {
    const response = await this.deleteWorldSpaceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a worker off a seat that has not started.
   */
  async deleteWorldStaffAssignmentRaw(requestParameters: DeleteWorldStaffAssignmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWorldStaffAssignment.');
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
      path: `/v1/world/staff/assignments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Take a worker off a seat that has not started.
   */
  async deleteWorldStaffAssignment(requestParameters: DeleteWorldStaffAssignmentRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldStaffAssignmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store\'s showroom in Crossly World: the room and its look, fixtures with their slot grids, where every item stands (pinned by a person or placed automatically), sharing settings and the stock that can stand there. The ETag is the version.
   */
  async getShowroomRaw(requestParameters: GetShowroomRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShowroomResponse>> {
    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showroom`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Your store\'s showroom in Crossly World: the room and its look, fixtures with their slot grids, where every item stands (pinned by a person or placed automatically), sharing settings and the stock that can stand there. The ETag is the version.
   */
  async getShowroom(requestParameters: GetShowroomRequest = {}, initOverrides?: RequestInit): Promise<GetShowroomResponse> {
    const response = await this.getShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A showroom\'s billing: included, active (paid through), past due or cancelled, and the rails a payment can use.
   */
  async getShowroomBillingRaw(requestParameters: GetShowroomBillingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShowroomBillingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShowroomBilling.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms/{id}/billing`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShowroomBillingResponseFromJSON(jsonValue));
  }

  /**
   * A showroom\'s billing: included, active (paid through), past due or cancelled, and the rails a payment can use.
   */
  async getShowroomBilling(requestParameters: GetShowroomBillingRequest, initOverrides?: RequestInit): Promise<GetShowroomBillingResponse> {
    const response = await this.getShowroomBillingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One showroom: room and look, fixtures (with holders), placements, settings (hours, auto-include) and stock. The ETag is the version.
   */
  async getShowroomByIdRaw(requestParameters: GetShowroomByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShowroomResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShowroomById.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShowroomResponseFromJSON(jsonValue));
  }

  /**
   * One showroom: room and look, fixtures (with holders), placements, settings (hours, auto-include) and stock. The ETag is the version.
   */
  async getShowroomById(requestParameters: GetShowroomByIdRequest, initOverrides?: RequestInit): Promise<GetShowroomResponse> {
    const response = await this.getShowroomByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Everything a showroom can be made of: fixture displays (kind, slots per unit), room sizes, themes, surfaces, shopfronts, facades, sign styles and fonts, window moods, and `holders`: every fixture holder with `owned` (free, or a premium one you bought in the in-world cosmetics market; an unowned premium holder is refused with holder_not_owned).
   */
  async getShowroomCatalogRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShowroomCatalogResponse>> {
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
      path: `/v1/showroom/catalog`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShowroomCatalogResponseFromJSON(jsonValue));
  }

  /**
   * Everything a showroom can be made of: fixture displays (kind, slots per unit), room sizes, themes, surfaces, shopfronts, facades, sign styles and fonts, window moods, and `holders`: every fixture holder with `owned` (free, or a premium one you bought in the in-world cosmetics market; an unowned premium holder is refused with holder_not_owned).
   */
  async getShowroomCatalog(initOverrides?: RequestInit): Promise<GetShowroomCatalogResponse> {
    const response = await this.getShowroomCatalogRaw(initOverrides);
    return await response.value();
  }

  /**
   * The plots a showroom stands on, and the plots your store owns or rents that it could stand on.
   */
  async getShowroomPlacementRaw(requestParameters: GetShowroomPlacementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShowroomPlacementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShowroomPlacement.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms/{id}/placement`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShowroomPlacementResponseFromJSON(jsonValue));
  }

  /**
   * The plots a showroom stands on, and the plots your store owns or rents that it could stand on.
   */
  async getShowroomPlacement(requestParameters: GetShowroomPlacementRequest, initOverrides?: RequestInit): Promise<GetShowroomPlacementResponse> {
    const response = await this.getShowroomPlacementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What visitors looked at in one of your rooms: viewers, looks, inspects and dwell per item over the last days (1-35, default 30).
   */
  async getSpatialSceneAttentionRaw(requestParameters: GetSpatialSceneAttentionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialSceneAttentionResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling getSpatialSceneAttention.');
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
      path: `/v1/spatial/scenes/{sceneId}/attention`.replace(`{${"sceneId"}}`, encodeURIComponent(String(requestParameters.sceneId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialSceneAttentionResponseFromJSON(jsonValue));
  }

  /**
   * What visitors looked at in one of your rooms: viewers, looks, inspects and dwell per item over the last days (1-35, default 30).
   */
  async getSpatialSceneAttention(requestParameters: GetSpatialSceneAttentionRequest, initOverrides?: RequestInit): Promise<GetSpatialSceneAttentionResponse> {
    const response = await this.getSpatialSceneAttentionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The listings you chose for the street window of your shop, in slot order (left, middle, right; empty = newest first), and `choices`: your listings that can go in it, newest first.
   */
  async getSpatialSceneWindowRaw(requestParameters: GetSpatialSceneWindowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialSceneWindowResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSpatialSceneWindow.');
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
      path: `/v1/spatial/scenes/{id}/window`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialSceneWindowResponseFromJSON(jsonValue));
  }

  /**
   * The listings you chose for the street window of your shop, in slot order (left, middle, right; empty = newest first), and `choices`: your listings that can go in it, newest first.
   */
  async getSpatialSceneWindow(requestParameters: GetSpatialSceneWindowRequest, initOverrides?: RequestInit): Promise<GetSpatialSceneWindowResponse> {
    const response = await this.getSpatialSceneWindowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where your shop stands, and the district theme your stock fits.
   */
  async getSpatialShopNeighbourhoodRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialShopNeighbourhoodResponse>> {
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
      path: `/v1/spatial/shop/neighbourhood`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialShopNeighbourhoodResponseFromJSON(jsonValue));
  }

  /**
   * Where your shop stands, and the district theme your stock fits.
   */
  async getSpatialShopNeighbourhood(initOverrides?: RequestInit): Promise<GetSpatialShopNeighbourhoodResponse> {
    const response = await this.getSpatialShopNeighbourhoodRaw(initOverrides);
    return await response.value();
  }

  /**
   * The room catalogue: every space profile (what it holds, how it is sorted, its containers) and the warehouse units.
   */
  async getSpatialSpaceRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialSpaceResponse>> {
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
      path: `/v1/spatial/spaces`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialSpaceResponseFromJSON(jsonValue));
  }

  /**
   * The room catalogue: every space profile (what it holds, how it is sorted, its containers) and the warehouse units.
   */
  async getSpatialSpace(initOverrides?: RequestInit): Promise<GetSpatialSpaceResponse> {
    const response = await this.getSpatialSpaceRaw(initOverrides);
    return await response.value();
  }

  /**
   * Street applications and invitations: yours, and those waiting on streets you own.
   */
  async getSpatialStreetAdmissionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetAdmissionResponse>> {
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
      path: `/v1/spatial/streets/admissions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetAdmissionResponseFromJSON(jsonValue));
  }

  /**
   * Street applications and invitations: yours, and those waiting on streets you own.
   */
  async getSpatialStreetAdmission(initOverrides?: RequestInit): Promise<GetSpatialStreetAdmissionResponse> {
    const response = await this.getSpatialStreetAdmissionRaw(initOverrides);
    return await response.value();
  }

  /**
   * The decor on a street you may dress, and what you can place.
   */
  async getSpatialStreetDecorRaw(requestParameters: GetSpatialStreetDecorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetDecorResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getSpatialStreetDecor.');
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
      path: `/v1/spatial/streets/{slug}/decor`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetDecorResponseFromJSON(jsonValue));
  }

  /**
   * The decor on a street you may dress, and what you can place.
   */
  async getSpatialStreetDecor(requestParameters: GetSpatialStreetDecorRequest, initOverrides?: RequestInit): Promise<GetSpatialStreetDecorResponse> {
    const response = await this.getSpatialStreetDecorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Arcade in Crossly World: data.cabinets (slot, where it stands, host -- piece, price_guess or empty --, game, title, blurb, the piece it hosts and where, record, packageId and thumbnail for a creator game from the Game Directory, players) and data.scores (the High Score wall: per game a title, kind -- leaderboard, record or top -- and up to five ASCII lines; a name shows only for somebody who chose to be seen by name, everyone else is \"A player\"), plus creatorGames (creator games with a cabinet now). Games are played in the world.
   */
  async getWorldArcadeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldArcadeResponse>> {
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
      path: `/v1/world/arcade`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldArcadeResponseFromJSON(jsonValue));
  }

  /**
   * The Arcade in Crossly World: data.cabinets (slot, where it stands, host -- piece, price_guess or empty --, game, title, blurb, the piece it hosts and where, record, packageId and thumbnail for a creator game from the Game Directory, players) and data.scores (the High Score wall: per game a title, kind -- leaderboard, record or top -- and up to five ASCII lines; a name shows only for somebody who chose to be seen by name, everyone else is \"A player\"), plus creatorGames (creator games with a cabinet now). Games are played in the world.
   */
  async getWorldArcade(initOverrides?: RequestInit): Promise<GetWorldArcadeResponse> {
    const response = await this.getWorldArcadeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your AI attendant and whether your AI key is connected.
   */
  async getWorldAttendantRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAttendantResponse>> {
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
      path: `/v1/world/attendant`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAttendantResponseFromJSON(jsonValue));
  }

  /**
   * Your AI attendant and whether your AI key is connected.
   */
  async getWorldAttendant(initOverrides?: RequestInit): Promise<GetWorldAttendantResponse> {
    const response = await this.getWorldAttendantRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Sales Aurora over the Commons in Crossly World: every real sale on Crossly in the last data.windowDays (30) days. data.total (sales in the window), data.families (key, label, colour, count per colour family: cards, coins, jewellery, electronics, media, fashion, toys, other) and data.sales (newest first, at most 48: family, ageHours, fresh -- sold in the last ten minutes, which shimmers). Aggregate only: no item, price, seller or platform. data.updatedAt is when it was read.
   */
  async getWorldAuroraRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAuroraResponse>> {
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
      path: `/v1/world/aurora`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAuroraResponseFromJSON(jsonValue));
  }

  /**
   * The Sales Aurora over the Commons in Crossly World: every real sale on Crossly in the last data.windowDays (30) days. data.total (sales in the window), data.families (key, label, colour, count per colour family: cards, coins, jewellery, electronics, media, fashion, toys, other) and data.sales (newest first, at most 48: family, ageHours, fresh -- sold in the last ten minutes, which shimmers). Aggregate only: no item, price, seller or platform. data.updatedAt is when it was read.
   */
  async getWorldAurora(initOverrides?: RequestInit): Promise<GetWorldAuroraResponse> {
    const response = await this.getWorldAuroraRaw(initOverrides);
    return await response.value();
  }

  /**
   * The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as \"garment:colour\" (outer and hat may be \"none\") with PUT /v1/world/avatar/look.
   */
  async getWorldAvatarBasicRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarBasicResponse>> {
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
      path: `/v1/world/avatar/basics`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarBasicResponseFromJSON(jsonValue));
  }

  /**
   * The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as \"garment:colour\" (outer and hat may be \"none\") with PUT /v1/world/avatar/look.
   */
  async getWorldAvatarBasic(initOverrides?: RequestInit): Promise<GetWorldAvatarBasicResponse> {
    const response = await this.getWorldAvatarBasicRaw(initOverrides);
    return await response.value();
  }

  /**
   * Whether others see your name in the world (named), or not (anonymous); null if you have never chosen.
   */
  async getWorldAvatarIdentityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarIdentityResponse>> {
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
      path: `/v1/world/avatar/identity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarIdentityResponseFromJSON(jsonValue));
  }

  /**
   * Whether others see your name in the world (named), or not (anonymous); null if you have never chosen.
   */
  async getWorldAvatarIdentity(initOverrides?: RequestInit): Promise<GetWorldAvatarIdentityResponse> {
    const response = await this.getWorldAvatarIdentityRaw(initOverrides);
    return await response.value();
  }

  /**
   * What you are wearing: the rig, its slots (avatar_head, avatar_body, avatar_outer -- a jacket over the top, avatar_legs, avatar_feet, avatar_back) and each worn entry -- a cosmetic or a real item -- with its verified-purchase mark. Carries no price, receipt id, seller or order.
   */
  async getWorldAvatarLoadoutRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarLoadoutResponse>> {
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
      path: `/v1/world/avatar/loadout`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarLoadoutResponseFromJSON(jsonValue));
  }

  /**
   * What you are wearing: the rig, its slots (avatar_head, avatar_body, avatar_outer -- a jacket over the top, avatar_legs, avatar_feet, avatar_back) and each worn entry -- a cosmetic or a real item -- with its verified-purchase mark. Carries no price, receipt id, seller or order.
   */
  async getWorldAvatarLoadout(initOverrides?: RequestInit): Promise<GetWorldAvatarLoadoutResponse> {
    const response = await this.getWorldAvatarLoadoutRaw(initOverrides);
    return await response.value();
  }

  /**
   * What somebody else is wearing, with the verified-purchase mark on each real item -- public on purpose, since a check only its owner can see is not a check. No price, receipt id, seller or order.
   */
  async getWorldAvatarLoadoutByUserIdRaw(requestParameters: GetWorldAvatarLoadoutByUserIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarLoadoutResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling getWorldAvatarLoadoutByUserId.');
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
      path: `/v1/world/avatar/loadout/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarLoadoutResponseFromJSON(jsonValue));
  }

  /**
   * What somebody else is wearing, with the verified-purchase mark on each real item -- public on purpose, since a check only its owner can see is not a check. No price, receipt id, seller or order.
   */
  async getWorldAvatarLoadoutByUserId(requestParameters: GetWorldAvatarLoadoutByUserIdRequest, initOverrides?: RequestInit): Promise<GetWorldAvatarLoadoutResponse> {
    const response = await this.getWorldAvatarLoadoutByUserIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your world look on the account: the handle you chose (null if anonymous) and your appearance; null if you never made one.
   */
  async getWorldAvatarLookRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarLookResponse>> {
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
      path: `/v1/world/avatar/look`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarLookResponseFromJSON(jsonValue));
  }

  /**
   * Your world look on the account: the handle you chose (null if anonymous) and your appearance; null if you never made one.
   */
  async getWorldAvatarLook(initOverrides?: RequestInit): Promise<GetWorldAvatarLookResponse> {
    const response = await this.getWorldAvatarLookRaw(initOverrides);
    return await response.value();
  }

  /**
   * The NFT you wear on your nameplate in the world, or null.
   */
  async getWorldAvatarNftBadgeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarNftBadgeResponse>> {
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
      path: `/v1/world/avatar/nft-badge`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarNftBadgeResponseFromJSON(jsonValue));
  }

  /**
   * The NFT you wear on your nameplate in the world, or null.
   */
  async getWorldAvatarNftBadge(initOverrides?: RequestInit): Promise<GetWorldAvatarNftBadgeResponse> {
    const response = await this.getWorldAvatarNftBadgeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Which rails (card, CBX) can pay in the world right now.
   */
  async getWorldBillingRailRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldBillingRailResponse>> {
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
      path: `/v1/world/billing/rails`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldBillingRailResponseFromJSON(jsonValue));
  }

  /**
   * Which rails (card, CBX) can pay in the world right now.
   */
  async getWorldBillingRail(initOverrides?: RequestInit): Promise<GetWorldBillingRailResponse> {
    const response = await this.getWorldBillingRailRaw(initOverrides);
    return await response.value();
  }

  /**
   * What your held NFTs unlock in Crossly World: each token with the capabilities its collection declared (wear, display, emote, gate, ...). Holding is your verified wallets (their synced tokens); the capabilities of a transferred token go within five minutes.
   */
  async getWorldCapabilityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCapabilityResponse>> {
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
      path: `/v1/world/capabilities`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCapabilityResponseFromJSON(jsonValue));
  }

  /**
   * What your held NFTs unlock in Crossly World: each token with the capabilities its collection declared (wear, display, emote, gate, ...). Holding is your verified wallets (their synced tokens); the capabilities of a transferred token go within five minutes.
   */
  async getWorldCapability(initOverrides?: RequestInit): Promise<GetWorldCapabilityResponse> {
    const response = await this.getWorldCapabilityRaw(initOverrides);
    return await response.value();
  }

  /**
   * The capability kinds of spec crossly.nft-capabilities/1: what each does, whether only the creator of the collection may declare it, whether it needs review, and which clients honour it.
   */
  async getWorldCapabilityCatalogueRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCapabilityCatalogueResponse>> {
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
      path: `/v1/world/capabilities/catalogue`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCapabilityCatalogueResponseFromJSON(jsonValue));
  }

  /**
   * The capability kinds of spec crossly.nft-capabilities/1: what each does, whether only the creator of the collection may declare it, whether it needs review, and which clients honour it.
   */
  async getWorldCapabilityCatalogue(initOverrides?: RequestInit): Promise<GetWorldCapabilityCatalogueResponse> {
    const response = await this.getWorldCapabilityCatalogueRaw(initOverrides);
    return await response.value();
  }

  /**
   * What you wear from your NFTs and COSM copies: your pick per avatar slot (head, body, legs, feet, back) and what the room sees.
   */
  async getWorldCapabilityWearRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCapabilityWearResponse>> {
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
      path: `/v1/world/capabilities/wear`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCapabilityWearResponseFromJSON(jsonValue));
  }

  /**
   * What you wear from your NFTs and COSM copies: your pick per avatar slot (head, body, legs, feet, back) and what the room sees.
   */
  async getWorldCapabilityWear(initOverrides?: RequestInit): Promise<GetWorldCapabilityWearResponse> {
    const response = await this.getWorldCapabilityWearRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Commons chest: data.window (this 20-minute window, UTC), spot ([x, z] on the plaza), endsAt (when the next chest comes) and mine (openedThis, and opened -- how many windows you have opened one in; the Chest opener pin comes at 10). A chest is opened by walking up to it in Crossly World, never over the API.
   */
  async getWorldChestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldChestResponse>> {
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
      path: `/v1/world/chests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldChestResponseFromJSON(jsonValue));
  }

  /**
   * The Commons chest: data.window (this 20-minute window, UTC), spot ([x, z] on the plaza), endsAt (when the next chest comes) and mine (openedThis, and opened -- how many windows you have opened one in; the Chest opener pin comes at 10). A chest is opened by walking up to it in Crossly World, never over the API.
   */
  async getWorldChest(initOverrides?: RequestInit): Promise<GetWorldChestResponse> {
    const response = await this.getWorldChestRaw(initOverrides);
    return await response.value();
  }

  /**
   * The live capability declaration of a collection (404 when it has none).
   */
  async getWorldCollectionCapabilityRaw(requestParameters: GetWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCollectionCapabilityResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWorldCollectionCapability.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWorldCollectionCapability.');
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
      path: `/v1/world/collections/{chain}/{contract}/capabilities`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCollectionCapabilityResponseFromJSON(jsonValue));
  }

  /**
   * The live capability declaration of a collection (404 when it has none).
   */
  async getWorldCollectionCapability(requestParameters: GetWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<GetWorldCollectionCapabilityResponse> {
    const response = await this.getWorldCollectionCapabilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your contest entries (best score, attempts used, payment state) and prizes (granted, or owed until their gate opens).
   */
  async getWorldContestMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldContestMineResponse>> {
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
      path: `/v1/world/contests/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldContestMineResponseFromJSON(jsonValue));
  }

  /**
   * Your contest entries (best score, attempts used, payment state) and prizes (granted, or owed until their gate opens).
   */
  async getWorldContestMine(initOverrides?: RequestInit): Promise<GetWorldContestMineResponse> {
    const response = await this.getWorldContestMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your world controls settings (look sensitivity, invert look, stick size, left-handed, camera distance, reduced camera motion, tap-to-walk, haptics) and whether you have seen the controls tutorial.
   */
  async getWorldControlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldControlResponse>> {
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
      path: `/v1/world/controls`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldControlResponseFromJSON(jsonValue));
  }

  /**
   * Your world controls settings (look sensitivity, invert look, stick size, left-handed, camera distance, reduced camera motion, tap-to-walk, haptics) and whether you have seen the controls tutorial.
   */
  async getWorldControl(initOverrides?: RequestInit): Promise<GetWorldControlResponse> {
    const response = await this.getWorldControlRaw(initOverrides);
    return await response.value();
  }

  /**
   * One convention. 404 for an unknown or malformed id alike.
   */
  async getWorldConventionRaw(requestParameters: GetWorldConventionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldConvention.');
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
      path: `/v1/world/conventions/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionResponseFromJSON(jsonValue));
  }

  /**
   * One convention. 404 for an unknown or malformed id alike.
   */
  async getWorldConvention(requestParameters: GetWorldConventionRequest, initOverrides?: RequestInit): Promise<GetWorldConventionResponse> {
    const response = await this.getWorldConventionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A convention from the exhibitor side: tiers with price, size, capacity and booths left, the rails that pay now, and your own booth (status, fee, paid, checked in, listings).
   */
  async getWorldConventionExhibitRaw(requestParameters: GetWorldConventionExhibitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionExhibitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldConventionExhibit.');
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
      path: `/v1/world/conventions/{id}/exhibit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionExhibitResponseFromJSON(jsonValue));
  }

  /**
   * A convention from the exhibitor side: tiers with price, size, capacity and booths left, the rails that pay now, and your own booth (status, fee, paid, checked in, listings).
   */
  async getWorldConventionExhibit(requestParameters: GetWorldConventionExhibitRequest, initOverrides?: RequestInit): Promise<GetWorldConventionExhibitResponse> {
    const response = await this.getWorldConventionExhibitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The hall design (booths, stage, signs, entrance, kiosk), its version and any problems.
   */
  async getWorldConventionHallRaw(requestParameters: GetWorldConventionHallRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionHallResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldConventionHall.');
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
      path: `/v1/world/conventions/{id}/hall`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionHallResponseFromJSON(jsonValue));
  }

  /**
   * The hall design (booths, stage, signs, entrance, kiosk), its version and any problems.
   */
  async getWorldConventionHall(requestParameters: GetWorldConventionHallRequest, initOverrides?: RequestInit): Promise<GetWorldConventionHallResponse> {
    const response = await this.getWorldConventionHallRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A convention you organise: its settings, booth tiers, every seller (status, booth, fee, paid, checked in) and the venue.
   */
  async getWorldConventionManageRaw(requestParameters: GetWorldConventionManageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionManageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldConventionManage.');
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
      path: `/v1/world/conventions/{id}/manage`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionManageResponseFromJSON(jsonValue));
  }

  /**
   * A convention you organise: its settings, booth tiers, every seller (status, booth, fee, paid, checked in) and the venue.
   */
  async getWorldConventionManage(requestParameters: GetWorldConventionManageRequest, initOverrides?: RequestInit): Promise<GetWorldConventionManageResponse> {
    const response = await this.getWorldConventionManageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The status page: sellers, booths filled per tier, walk-ins, sales of brought listings, booth fees paid and owed.
   */
  async getWorldConventionStatusPageRaw(requestParameters: GetWorldConventionStatusPageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldConventionStatusPageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldConventionStatusPage.');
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
      path: `/v1/world/conventions/{id}/status-page`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldConventionStatusPageResponseFromJSON(jsonValue));
  }

  /**
   * The status page: sellers, booths filled per tier, walk-ins, sales of brought listings, booth fees paid and owed.
   */
  async getWorldConventionStatusPage(requestParameters: GetWorldConventionStatusPageRequest, initOverrides?: RequestInit): Promise<GetWorldConventionStatusPageResponse> {
    const response = await this.getWorldConventionStatusPageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your COSM balance: baseUnits (a STRING -- COSM has 6 decimals and overflows a JSON number), decimals, available (false = COSM is not provisioned on this deployment, not a zero balance).
   */
  async getWorldCosmBalanceRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCosmBalanceResponse>> {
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
      path: `/v1/world/cosm/balance`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCosmBalanceResponseFromJSON(jsonValue));
  }

  /**
   * Your COSM balance: baseUnits (a STRING -- COSM has 6 decimals and overflows a JSON number), decimals, available (false = COSM is not provisioned on this deployment, not a zero balance).
   */
  async getWorldCosmBalance(initOverrides?: RequestInit): Promise<GetWorldCosmBalanceResponse> {
    const response = await this.getWorldCosmBalanceRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your crew: data.crew is null when you are in none, else its name, tag, join code and whether you own it; data.members lists up to 30 members, each with the public room they are in right now when they chose to be seen by name (else null).
   */
  async getWorldCrewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCrewResponse>> {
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
      path: `/v1/world/crew`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCrewResponseFromJSON(jsonValue));
  }

  /**
   * Your crew: data.crew is null when you are in none, else its name, tag, join code and whether you own it; data.members lists up to 30 members, each with the public room they are in right now when they chose to be seen by name (else null).
   */
  async getWorldCrew(initOverrides?: RequestInit): Promise<GetWorldCrewResponse> {
    const response = await this.getWorldCrewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your crew chat: data.messages is the last 50 lines (from, name, text, at), kept in memory only, so it starts empty after a restart. 404 when you are in no crew.
   */
  async getWorldCrewChatRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse>> {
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
      path: `/v1/world/crew/chat`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponseFromJSON(jsonValue));
  }

  /**
   * Your crew chat: data.messages is the last 50 lines (from, name, text, at), kept in memory only, so it starts empty after a restart. 404 when you are in no crew.
   */
  async getWorldCrewChat(initOverrides?: RequestInit): Promise<WorldResponse> {
    const response = await this.getWorldCrewChatRaw(initOverrides);
    return await response.value();
  }

  /**
   * The game leaderboards (Price Guess, hunts, speed trades; this week and all time) ranked among your crew only, each member by the name the crew sees. 404 when you are in no crew.
   */
  async getWorldCrewLeaderboardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGameLeaderboardResponse>> {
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
      path: `/v1/world/crew/leaderboards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGameLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * The game leaderboards (Price Guess, hunts, speed trades; this week and all time) ranked among your crew only, each member by the name the crew sees. 404 when you are in no crew.
   */
  async getWorldCrewLeaderboard(initOverrides?: RequestInit): Promise<GetGameLeaderboardResponse> {
    const response = await this.getWorldCrewLeaderboardRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your direct-message thread with one friend, oldest first (the last 100 lines: id, from, text, at, mine). Reading it marks their lines read.
   */
  async getWorldDmRaw(requestParameters: GetWorldDmRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldDmResponse>> {
    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling getWorldDm.');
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
      path: `/v1/world/dms/{userId}`.replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldDmResponseFromJSON(jsonValue));
  }

  /**
   * Your direct-message thread with one friend, oldest first (the last 100 lines: id, from, text, at, mine). Reading it marks their lines read.
   */
  async getWorldDm(requestParameters: GetWorldDmRequest, initOverrides?: RequestInit): Promise<GetWorldDmResponse> {
    const response = await this.getWorldDmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The things you own that a show-off emote can hold up.
   */
  async getWorldEmoteShowableRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldEmoteShowableResponse>> {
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
      path: `/v1/world/emotes/showable`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldEmoteShowableResponseFromJSON(jsonValue));
  }

  /**
   * The things you own that a show-off emote can hold up.
   */
  async getWorldEmoteShowable(initOverrides?: RequestInit): Promise<GetWorldEmoteShowableResponse> {
    const response = await this.getWorldEmoteShowableRaw(initOverrides);
    return await response.value();
  }

  /**
   * Fireflies on the Commons lawn: data.day (today, UTC), today (fireflies everyone has caught today) and mine (today -- your catches today, up to perDay -- total, all your catches; the Firefly Catcher pin comes at 30 -- and perDay). Fireflies are caught by walking up to a lit one in Crossly World after dark, never over the API, and nothing is spent.
   */
  async getWorldFireflyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldFireflyResponse>> {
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
      path: `/v1/world/fireflies`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldFireflyResponseFromJSON(jsonValue));
  }

  /**
   * Fireflies on the Commons lawn: data.day (today, UTC), today (fireflies everyone has caught today) and mine (today -- your catches today, up to perDay -- total, all your catches; the Firefly Catcher pin comes at 30 -- and perDay). Fireflies are caught by walking up to a lit one in Crossly World after dark, never over the API, and nothing is spent.
   */
  async getWorldFirefly(initOverrides?: RequestInit): Promise<GetWorldFireflyResponse> {
    const response = await this.getWorldFireflyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your walking storefront, last 7 days: distinct people who tapped \"Shop this\" or \"Offer\" on what you wore, and how many of each. Counts only; nobody is identified.
   */
  async getWorldFitStatRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldFitStatResponse>> {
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
      path: `/v1/world/fits/stats`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldFitStatResponseFromJSON(jsonValue));
  }

  /**
   * Your walking storefront, last 7 days: distinct people who tapped \"Shop this\" or \"Offer\" on what you wore, and how many of each. Counts only; nobody is identified.
   */
  async getWorldFitStat(initOverrides?: RequestInit): Promise<GetWorldFitStatResponse> {
    const response = await this.getWorldFitStatRaw(initOverrides);
    return await response.value();
  }

  /**
   * What your outfit is worth on the market: cents (sum of each catalogued piece\'s order-book price -- last sale, else lowest ask), pieces worn, how many were priced, and share (whether you show it on your card).
   */
  async getWorldFitValueRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldFitValueResponse>> {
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
      path: `/v1/world/fit-value`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldFitValueResponseFromJSON(jsonValue));
  }

  /**
   * What your outfit is worth on the market: cents (sum of each catalogued piece\'s order-book price -- last sale, else lowest ask), pieces worn, how many were priced, and share (whether you show it on your card).
   */
  async getWorldFitValue(initOverrides?: RequestInit): Promise<GetWorldFitValueResponse> {
    const response = await this.getWorldFitValueRaw(initOverrides);
    return await response.value();
  }

  /**
   * One live game: its manifest, its store items and which you own.
   */
  async getWorldGameRaw(requestParameters: GetWorldGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldGame.');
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
      path: `/v1/world/games/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameResponseFromJSON(jsonValue));
  }

  /**
   * One live game: its manifest, its store items and which you own.
   */
  async getWorldGame(requestParameters: GetWorldGameRequest, initOverrides?: RequestInit): Promise<GetWorldGameResponse> {
    const response = await this.getWorldGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A live game leaderboard, this week and all time, by its manifest scoring (wins, best points, or best time). Only people who chose to be named show by name. scoring is null for a game that keeps no board.
   */
  async getWorldGameLeaderboardRaw(requestParameters: GetWorldGameLeaderboardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameLeaderboardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldGameLeaderboard.');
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
      path: `/v1/world/games/{id}/leaderboard`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * A live game leaderboard, this week and all time, by its manifest scoring (wins, best points, or best time). Only people who chose to be named show by name. scoring is null for a game that keeps no board.
   */
  async getWorldGameLeaderboard(requestParameters: GetWorldGameLeaderboardRequest, initOverrides?: RequestInit): Promise<GetWorldGameLeaderboardResponse> {
    const response = await this.getWorldGameLeaderboardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your game packages with every version, its review state and decision note.
   */
  async getWorldGamePackageRaw(requestParameters: GetWorldGamePackageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGamePackageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldGamePackage.');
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
      path: `/v1/world/games/packages/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGamePackageResponseFromJSON(jsonValue));
  }

  /**
   * One of your game packages with every version, its review state and decision note.
   */
  async getWorldGamePackage(requestParameters: GetWorldGamePackageRequest, initOverrides?: RequestInit): Promise<GetWorldGamePackageResponse> {
    const response = await this.getWorldGamePackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Play stats for one of your Classic games: 30-day totals, the daily series the launcher ranks on (uniques, sessions, playtime, first-play bounces, D1/D7/D28), its ranking score, test impressions and players right now. ?days=1-90.
   */
  async getWorldGamePackageStatRaw(requestParameters: GetWorldGamePackageStatRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGamePackageStatResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldGamePackageStat.');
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
      path: `/v1/world/games/packages/{id}/stats`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGamePackageStatResponseFromJSON(jsonValue));
  }

  /**
   * Play stats for one of your Classic games: 30-day totals, the daily series the launcher ranks on (uniques, sessions, playtime, first-play bounces, D1/D7/D28), its ranking score, test impressions and players right now. ?days=1-90.
   */
  async getWorldGamePackageStat(requestParameters: GetWorldGamePackageStatRequest, initOverrides?: RequestInit): Promise<GetWorldGamePackageStatResponse> {
    const response = await this.getWorldGamePackageStatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every version of one of your Classic games: draft, pending, approved, rejected, withdrawn or cancelled, which one is live, its documents and report.
   */
  async getWorldGamePackageVersionRaw(requestParameters: GetWorldGamePackageVersionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGamePackageVersionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldGamePackageVersion.');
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
      path: `/v1/world/games/packages/{id}/versions`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGamePackageVersionResponseFromJSON(jsonValue));
  }

  /**
   * Every version of one of your Classic games: draft, pending, approved, rejected, withdrawn or cancelled, which one is live, its documents and report.
   */
  async getWorldGamePackageVersion(requestParameters: GetWorldGamePackageVersionRequest, initOverrides?: RequestInit): Promise<GetWorldGamePackageVersionResponse> {
    const response = await this.getWorldGamePackageVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A fresh game package from a template (table, arena, object; collection is an NFT capability declaration), as { path, base64 } files: the world-kit init, for an agent with no local kit. ?id=my-game&name=My Game.
   */
  async getWorldGameTemplateRaw(requestParameters: GetWorldGameTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameTemplateResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling getWorldGameTemplate.');
    }

    const queryParameters: any = {};

    if (requestParameters.id !== undefined) {
      queryParameters['id'] = requestParameters.id;
    }

    if (requestParameters.name !== undefined) {
      queryParameters['name'] = requestParameters.name;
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
      path: `/v1/world/games/templates/{kind}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameTemplateResponseFromJSON(jsonValue));
  }

  /**
   * A fresh game package from a template (table, arena, object; collection is an NFT capability declaration), as { path, base64 } files: the world-kit init, for an agent with no local kit. ?id=my-game&name=My Game.
   */
  async getWorldGameTemplate(requestParameters: GetWorldGameTemplateRequest, initOverrides?: RequestInit): Promise<GetWorldGameTemplateResponse> {
    const response = await this.getWorldGameTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Hall of Grails in Crossly World: data.exhibition (key, title, blurb, endsAt -- a new one every Monday UTC -- and next, the coming one\'s title) and data.exhibits, up to twelve real catalogue items in slot order (skuId, name, brand, imageUrl, thumbUrl, retailCents, lowestAskCents, lastSaleCents: the live order book, null when the market has none). The first stands on the centre plinth. Buy, bid or watch an exhibit through the market endpoints with its skuId.
   */
  async getWorldHallRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHallResponse>> {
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
      path: `/v1/world/hall`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHallResponseFromJSON(jsonValue));
  }

  /**
   * The Hall of Grails in Crossly World: data.exhibition (key, title, blurb, endsAt -- a new one every Monday UTC -- and next, the coming one\'s title) and data.exhibits, up to twelve real catalogue items in slot order (skuId, name, brand, imageUrl, thumbUrl, retailCents, lowestAskCents, lastSaleCents: the live order book, null when the market has none). The first stands on the centre plinth. Buy, bid or watch an exhibit through the market endpoints with its skuId.
   */
  async getWorldHall(initOverrides?: RequestInit): Promise<GetWorldHallResponse> {
    const response = await this.getWorldHallRaw(initOverrides);
    return await response.value();
  }

  /**
   * Lend to the Hall: this week\'s exhibition (key, title, categorySlug, endsAt), your loans on show (id, vaultItemId, skuId, name, credit, since) and the vault pieces you can lend (eligible: vaultItemId, skuId, name, imageUrl, grade) -- held in your Crossly vault, not pledged, in the exhibition\'s category. perMember is how many you may lend each week.
   */
  async getWorldHallLoanRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHallLoanResponse>> {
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
      path: `/v1/world/hall/loans`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHallLoanResponseFromJSON(jsonValue));
  }

  /**
   * Lend to the Hall: this week\'s exhibition (key, title, categorySlug, endsAt), your loans on show (id, vaultItemId, skuId, name, credit, since) and the vault pieces you can lend (eligible: vaultItemId, skuId, name, imageUrl, grade) -- held in your Crossly vault, not pledged, in the exhibition\'s category. perMember is how many you may lend each week.
   */
  async getWorldHallLoan(initOverrides?: RequestInit): Promise<GetWorldHallLoanResponse> {
    const response = await this.getWorldHallLoanRaw(initOverrides);
    return await response.value();
  }

  /**
   * What you can place in your home: your items and your furniture.
   */
  async getWorldHomePlaceableRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHomePlaceableResponse>> {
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
      path: `/v1/world/home/placeable`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHomePlaceableResponseFromJSON(jsonValue));
  }

  /**
   * What you can place in your home: your items and your furniture.
   */
  async getWorldHomePlaceable(initOverrides?: RequestInit): Promise<GetWorldHomePlaceableResponse> {
    const response = await this.getWorldHomePlaceableRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Great Hunt: data.season (id, name, startsAt, endsAt, the title and how many earn it, live), started (you read the first clue), held (keys held, 0-3, always in the order copper, jade, crystal), keys (each with its name, colour, its riddle once it is yours to read, and when you picked it up), and cleared (your rank through the Gate this season, when, and whether you earned the title) or null. Keys are picked up by walking to them in Crossly World; nothing here takes one.
   */
  async getWorldHuntRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHuntResponse>> {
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
      path: `/v1/world/hunt`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHuntResponseFromJSON(jsonValue));
  }

  /**
   * Your Great Hunt: data.season (id, name, startsAt, endsAt, the title and how many earn it, live), started (you read the first clue), held (keys held, 0-3, always in the order copper, jade, crystal), keys (each with its name, colour, its riddle once it is yours to read, and when you picked it up), and cleared (your rank through the Gate this season, when, and whether you earned the title) or null. Keys are picked up by walking to them in Crossly World; nothing here takes one.
   */
  async getWorldHunt(initOverrides?: RequestInit): Promise<GetWorldHuntResponse> {
    const response = await this.getWorldHuntRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Great Hunt Scoreboard, as the monolith in the Commons shows it: data.season (the running season, or the last one between seasons), finishers (the first ten through the Gate in order: rank, name, short, named, at, titled -- a name shows only for somebody who chose to be seen by name in the world, everyone else is \"A player\") and total (everybody through the Gate this season).
   */
  async getWorldHuntScoreboardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldHuntScoreboardResponse>> {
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
      path: `/v1/world/hunt/scoreboard`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldHuntScoreboardResponseFromJSON(jsonValue));
  }

  /**
   * The Great Hunt Scoreboard, as the monolith in the Commons shows it: data.season (the running season, or the last one between seasons), finishers (the first ten through the Gate in order: rank, name, short, named, at, titled -- a name shows only for somebody who chose to be seen by name in the world, everyone else is \"A player\") and total (everybody through the Gate this season).
   */
  async getWorldHuntScoreboard(initOverrides?: RequestInit): Promise<GetWorldHuntScoreboardResponse> {
    const response = await this.getWorldHuntScoreboardRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your interactive designs: its draft source, the last static check, and every submitted version with its review state.
   */
  async getWorldInteractiveDesignRaw(requestParameters: GetWorldInteractiveDesignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldInteractiveDesignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldInteractiveDesign.');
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
      path: `/v1/world/interactive/designs/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldInteractiveDesignResponseFromJSON(jsonValue));
  }

  /**
   * One of your interactive designs: its draft source, the last static check, and every submitted version with its review state.
   */
  async getWorldInteractiveDesign(requestParameters: GetWorldInteractiveDesignRequest, initOverrides?: RequestInit): Promise<GetWorldInteractiveDesignResponse> {
    const response = await this.getWorldInteractiveDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The jobs board: open staff shifts you could claim, your claimed shifts and open price checks (appraisals), as the world shows them.
   */
  async getWorldJobRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldJobResponse>> {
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
      path: `/v1/world/jobs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldJobResponseFromJSON(jsonValue));
  }

  /**
   * The jobs board: open staff shifts you could claim, your claimed shifts and open price checks (appraisals), as the world shows them.
   */
  async getWorldJob(initOverrides?: RequestInit): Promise<GetWorldJobResponse> {
    const response = await this.getWorldJobRaw(initOverrides);
    return await response.value();
  }

  /**
   * Kites flown on the Commons lawn: data.day (today, UTC), today (kites everyone has flown today) and mine (today -- yours today, up to perDay -- perDay, and days -- the days you have flown one on; the Kite flyer pin comes at 5). Kites are flown by standing out on the lawn in Crossly World by day, never over the API, and nothing is spent.
   */
  async getWorldKiteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldKiteResponse>> {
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
      path: `/v1/world/kites`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldKiteResponseFromJSON(jsonValue));
  }

  /**
   * Kites flown on the Commons lawn: data.day (today, UTC), today (kites everyone has flown today) and mine (today -- yours today, up to perDay -- perDay, and days -- the days you have flown one on; the Kite flyer pin comes at 5). Kites are flown by standing out on the lawn in Crossly World by day, never over the API, and nothing is spent.
   */
  async getWorldKite(initOverrides?: RequestInit): Promise<GetWorldKiteResponse> {
    const response = await this.getWorldKiteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sky lanterns in the Commons: data.day (today, UTC), today (lanterns everyone has released today) and mine (today -- yours today, up to perDay -- perDay, and days -- the days you have released one on; the Lantern lighter pin comes at 5). Lanterns are released at the lantern stand in Crossly World, never over the API, and nothing is spent.
   */
  async getWorldLanternRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldKiteResponse>> {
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
      path: `/v1/world/lanterns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldKiteResponseFromJSON(jsonValue));
  }

  /**
   * Sky lanterns in the Commons: data.day (today, UTC), today (lanterns everyone has released today) and mine (today -- yours today, up to perDay -- perDay, and days -- the days you have released one on; the Lantern lighter pin comes at 5). Lanterns are released at the lantern stand in Crossly World, never over the API, and nothing is spent.
   */
  async getWorldLantern(initOverrides?: RequestInit): Promise<GetWorldKiteResponse> {
    const response = await this.getWorldLanternRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Carnival Plaza launcher: portals for Classic games, Crossly\'s own card games and the Commons card tables, each with players right now, your friends inside, its ranking score (published weights, retention-weighted, first-play bounce negative) and where Play goes. Twelve ring slots: friends\' pick, new & rising (guaranteed test impressions), then the top, first-party capped at 25%.
   */
  async getWorldLauncherRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldLauncherResponse>> {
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
      path: `/v1/worlds/launcher`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldLauncherResponseFromJSON(jsonValue));
  }

  /**
   * The Carnival Plaza launcher: portals for Classic games, Crossly\'s own card games and the Commons card tables, each with players right now, your friends inside, its ranking score (published weights, retention-weighted, first-play bounce negative) and where Play goes. Twelve ring slots: friends\' pick, new & rising (guaranteed test impressions), then the top, first-party capped at 25%.
   */
  async getWorldLauncher(initOverrides?: RequestInit): Promise<GetWorldLauncherResponse> {
    const response = await this.getWorldLauncherRaw(initOverrides);
    return await response.value();
  }

  /**
   * World money over 7, 30 or 90 days: plot purchases, maintenance, rent, deed sales, staff wages, shifts and stalls, in and out.
   */
  async getWorldManageLedgerRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldManageLedgerResponse>> {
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
      path: `/v1/world/manage/ledger`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldManageLedgerResponseFromJSON(jsonValue));
  }

  /**
   * World money over 7, 30 or 90 days: plot purchases, maintenance, rent, deed sales, staff wages, shifts and stalls, in and out.
   */
  async getWorldManageLedger(initOverrides?: RequestInit): Promise<GetWorldManageLedgerResponse> {
    const response = await this.getWorldManageLedgerRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World at a glance: shop and addresses, property, staff and shifts, conventions, stalls, 30-day visitors and money.
   */
  async getWorldManageOverviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldManageOverviewResponse>> {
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
      path: `/v1/world/manage/overview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldManageOverviewResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World at a glance: shop and addresses, property, staff and shifts, conventions, stalls, 30-day visitors and money.
   */
  async getWorldManageOverview(initOverrides?: RequestInit): Promise<GetWorldManageOverviewResponse> {
    const response = await this.getWorldManageOverviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Who came to your world shop over 7, 30 or 90 days: the funnel, attention by day, most-looked and most-wanted items.
   */
  async getWorldManageVisitorRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldManageVisitorResponse>> {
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
      path: `/v1/world/manage/visitors`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldManageVisitorResponseFromJSON(jsonValue));
  }

  /**
   * Who came to your world shop over 7, 30 or 90 days: the funnel, attention by day, most-looked and most-wanted items.
   */
  async getWorldManageVisitor(initOverrides?: RequestInit): Promise<GetWorldManageVisitorResponse> {
    const response = await this.getWorldManageVisitorRaw(initOverrides);
    return await response.value();
  }

  /**
   * One plot or street in the Market: price, renders, neighbours, foot traffic, history.
   */
  async getWorldMarketRaw(requestParameters: GetWorldMarketRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldMarketResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling getWorldMarket.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldMarket.');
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
      path: `/v1/world/market/{kind}/{id}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldMarketResponseFromJSON(jsonValue));
  }

  /**
   * One plot or street in the Market: price, renders, neighbours, foot traffic, history.
   */
  async getWorldMarket(requestParameters: GetWorldMarketRequest, initOverrides?: RequestInit): Promise<GetWorldMarketResponse> {
    const response = await this.getWorldMarketRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether you may claim a plot on a neighbourhood street (its top sellers by recent sales), and why not.
   */
  async getWorldNeighbourhoodClaimRaw(requestParameters: GetWorldNeighbourhoodClaimRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldNeighbourhoodClaimResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldNeighbourhoodClaim.');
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
      path: `/v1/world/neighbourhoods/{slug}/claim`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldNeighbourhoodClaimResponseFromJSON(jsonValue));
  }

  /**
   * Whether you may claim a plot on a neighbourhood street (its top sellers by recent sales), and why not.
   */
  async getWorldNeighbourhoodClaim(requestParameters: GetWorldNeighbourhoodClaimRequest, initOverrides?: RequestInit): Promise<GetWorldNeighbourhoodClaimResponse> {
    const response = await this.getWorldNeighbourhoodClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your party chat: the recent lines. 404 when this is not your party.
   */
  async getWorldPartyChatRaw(requestParameters: GetWorldPartyChatRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldPartyChat.');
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
      path: `/v1/world/parties/{id}/chat`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldResponseFromJSON(jsonValue));
  }

  /**
   * Your party chat: the recent lines. 404 when this is not your party.
   */
  async getWorldPartyChat(requestParameters: GetWorldPartyChatRequest, initOverrides?: RequestInit): Promise<WorldResponse> {
    const response = await this.getWorldPartyChatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Trade Floor\'s wall of wants, its authentication desk and its Vault Markets ticker (vaultMovers: bookKey, name, label, units, markCents, change24hBps; only the trade-floor place has them).
   */
  async getWorldPlaceBoardRaw(requestParameters: GetWorldPlaceBoardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceBoardResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceBoard.');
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
      path: `/v1/world/places/{slug}/boards`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceBoardResponseFromJSON(jsonValue));
  }

  /**
   * The Trade Floor\'s wall of wants, its authentication desk and its Vault Markets ticker (vaultMovers: bookKey, name, label, units, markCents, change24hBps; only the trade-floor place has them).
   */
  async getWorldPlaceBoard(requestParameters: GetWorldPlaceBoardRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceBoardResponse> {
    const response = await this.getWorldPlaceBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One collection room: every piece of the set, owned or missing. 404 for an unknown room or set.
   */
  async getWorldPlaceCollectionRaw(requestParameters: GetWorldPlaceCollectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceCollectionResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceCollection.');
    }

    if (requestParameters.category === null || requestParameters.category === undefined) {
      throw new runtime.RequiredError('category','Required parameter requestParameters.category was null or undefined when calling getWorldPlaceCollection.');
    }

    if (requestParameters.brand === null || requestParameters.brand === undefined) {
      throw new runtime.RequiredError('brand','Required parameter requestParameters.brand was null or undefined when calling getWorldPlaceCollection.');
    }

    if (requestParameters.model === null || requestParameters.model === undefined) {
      throw new runtime.RequiredError('model','Required parameter requestParameters.model was null or undefined when calling getWorldPlaceCollection.');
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
      path: `/v1/world/places/{slug}/collections/{category}/{brand}/{model}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"category"}}`, encodeURIComponent(String(requestParameters.category))).replace(`{${"brand"}}`, encodeURIComponent(String(requestParameters.brand))).replace(`{${"model"}}`, encodeURIComponent(String(requestParameters.model))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceCollectionResponseFromJSON(jsonValue));
  }

  /**
   * One collection room: every piece of the set, owned or missing. 404 for an unknown room or set.
   */
  async getWorldPlaceCollection(requestParameters: GetWorldPlaceCollectionRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceCollectionResponse> {
    const response = await this.getWorldPlaceCollectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The owner\'s next drop (name, cover, time, live) and how many people are waiting in the room.
   */
  async getWorldPlaceDropRaw(requestParameters: GetWorldPlaceDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceDropResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceDrop.');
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
      path: `/v1/world/places/{slug}/drop`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceDropResponseFromJSON(jsonValue));
  }

  /**
   * The owner\'s next drop (name, cover, time, live) and how many people are waiting in the room.
   */
  async getWorldPlaceDrop(requestParameters: GetWorldPlaceDropRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceDropResponse> {
    const response = await this.getWorldPlaceDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * How many people looked at one item in this room today.
   */
  async getWorldPlaceItemInterestRaw(requestParameters: GetWorldPlaceItemInterestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceItemInterestResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceItemInterest.');
    }

    if (requestParameters.itemId === null || requestParameters.itemId === undefined) {
      throw new runtime.RequiredError('itemId','Required parameter requestParameters.itemId was null or undefined when calling getWorldPlaceItemInterest.');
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
      path: `/v1/world/places/{slug}/items/{itemId}/interest`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"itemId"}}`, encodeURIComponent(String(requestParameters.itemId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceItemInterestResponseFromJSON(jsonValue));
  }

  /**
   * How many people looked at one item in this room today.
   */
  async getWorldPlaceItemInterest(requestParameters: GetWorldPlaceItemInterestRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceItemInterestResponse> {
    const response = await this.getWorldPlaceItemInterestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The owner\'s live sale: their stream and the lot on the block, or null.
   */
  async getWorldPlaceLiveRaw(requestParameters: GetWorldPlaceLiveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceLiveResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceLive.');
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
      path: `/v1/world/places/{slug}/live`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceLiveResponseFromJSON(jsonValue));
  }

  /**
   * The owner\'s live sale: their stream and the lot on the block, or null.
   */
  async getWorldPlaceLive(requestParameters: GetWorldPlaceLiveRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceLiveResponse> {
    const response = await this.getWorldPlaceLiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The shop whose public room this is (username and name), or null.
   */
  async getWorldPlaceSellerRaw(requestParameters: GetWorldPlaceSellerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceSellerResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceSeller.');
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
      path: `/v1/world/places/{slug}/seller`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceSellerResponseFromJSON(jsonValue));
  }

  /**
   * The shop whose public room this is (username and name), or null.
   */
  async getWorldPlaceSeller(requestParameters: GetWorldPlaceSellerRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceSellerResponse> {
    const response = await this.getWorldPlaceSellerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The shop\'s pet kind, or null.
   */
  async getWorldPlaceShopPetRaw(requestParameters: GetWorldPlaceShopPetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlaceShopPetResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldPlaceShopPet.');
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
      path: `/v1/world/places/{slug}/shop-pet`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlaceShopPetResponseFromJSON(jsonValue));
  }

  /**
   * The shop\'s pet kind, or null.
   */
  async getWorldPlaceShopPet(requestParameters: GetWorldPlaceShopPetRequest, initOverrides?: RequestInit): Promise<GetWorldPlaceShopPetResponse> {
    const response = await this.getWorldPlaceShopPetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One plot of yours: showroom, rental, value, upkeep.
   */
  async getWorldPropertyPlotRaw(requestParameters: GetWorldPropertyPlotRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPropertyPlotResponse>> {
    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling getWorldPropertyPlot.');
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
      path: `/v1/world/property/plots/{plotId}`.replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPropertyPlotResponseFromJSON(jsonValue));
  }

  /**
   * One plot of yours: showroom, rental, value, upkeep.
   */
  async getWorldPropertyPlot(requestParameters: GetWorldPropertyPlotRequest, initOverrides?: RequestInit): Promise<GetWorldPropertyPlotResponse> {
    const response = await this.getWorldPropertyPlotRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One plot you rent out, with its payments.
   */
  async getWorldPropertyRentalRaw(requestParameters: GetWorldPropertyRentalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPropertyRentalResponse>> {
    if (requestParameters.leaseId === null || requestParameters.leaseId === undefined) {
      throw new runtime.RequiredError('leaseId','Required parameter requestParameters.leaseId was null or undefined when calling getWorldPropertyRental.');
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
      path: `/v1/world/property/rentals/{leaseId}`.replace(`{${"leaseId"}}`, encodeURIComponent(String(requestParameters.leaseId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPropertyRentalResponseFromJSON(jsonValue));
  }

  /**
   * One plot you rent out, with its payments.
   */
  async getWorldPropertyRental(requestParameters: GetWorldPropertyRentalRequest, initOverrides?: RequestInit): Promise<GetWorldPropertyRentalResponse> {
    const response = await this.getWorldPropertyRentalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One plot you rent, with its payments.
   */
  async getWorldPropertyRentingRaw(requestParameters: GetWorldPropertyRentingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPropertyRentalResponse>> {
    if (requestParameters.leaseId === null || requestParameters.leaseId === undefined) {
      throw new runtime.RequiredError('leaseId','Required parameter requestParameters.leaseId was null or undefined when calling getWorldPropertyRenting.');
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
      path: `/v1/world/property/renting/{leaseId}`.replace(`{${"leaseId"}}`, encodeURIComponent(String(requestParameters.leaseId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPropertyRentalResponseFromJSON(jsonValue));
  }

  /**
   * One plot you rent, with its payments.
   */
  async getWorldPropertyRenting(requestParameters: GetWorldPropertyRentingRequest, initOverrides?: RequestInit): Promise<GetWorldPropertyRentalResponse> {
    const response = await this.getWorldPropertyRentingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Which Worlds payment rails are on now: cash (card), CBX, or both.
   */
  async getWorldRailRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldRailResponse>> {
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
      path: `/v1/world/rails`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldRailResponseFromJSON(jsonValue));
  }

  /**
   * Which Worlds payment rails are on now: cash (card), CBX, or both.
   */
  async getWorldRail(initOverrides?: RequestInit): Promise<GetWorldRailResponse> {
    const response = await this.getWorldRailRaw(initOverrides);
    return await response.value();
  }

  /**
   * One Space: its layout, host, events and your place in it.
   */
  async getWorldSpaceRaw(requestParameters: GetWorldSpaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldSpaceResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldSpace.');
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
      path: `/v1/world/spaces/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldSpaceResponseFromJSON(jsonValue));
  }

  /**
   * One Space: its layout, host, events and your place in it.
   */
  async getWorldSpace(requestParameters: GetWorldSpaceRequest, initOverrides?: RequestInit): Promise<GetWorldSpaceResponse> {
    const response = await this.getWorldSpaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether you may open a Space: sellers only, at most two active.
   */
  async getWorldSpaceCanHostRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldSpaceCanHostResponse>> {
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
      path: `/v1/world/spaces/can-host`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldSpaceCanHostResponseFromJSON(jsonValue));
  }

  /**
   * Whether you may open a Space: sellers only, at most two active.
   */
  async getWorldSpaceCanHost(initOverrides?: RequestInit): Promise<GetWorldSpaceCanHostResponse> {
    const response = await this.getWorldSpaceCanHostRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your postings, with its shifts.
   */
  async getWorldStaffPostingRaw(requestParameters: GetWorldStaffPostingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStaffPostingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldStaffPosting.');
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
      path: `/v1/world/staff/postings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStaffPostingResponseFromJSON(jsonValue));
  }

  /**
   * One of your postings, with its shifts.
   */
  async getWorldStaffPosting(requestParameters: GetWorldStaffPostingRequest, initOverrides?: RequestInit): Promise<GetWorldStaffPostingResponse> {
    const response = await this.getWorldStaffPostingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your employer reputation, rated by the people who worked your public jobs.
   */
  async getWorldStaffReputationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStaffReputationResponse>> {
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
      path: `/v1/world/staff/reputation`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStaffReputationResponseFromJSON(jsonValue));
  }

  /**
   * Your employer reputation, rated by the people who worked your public jobs.
   */
  async getWorldStaffReputation(initOverrides?: RequestInit): Promise<GetWorldStaffReputationResponse> {
    const response = await this.getWorldStaffReputationRaw(initOverrides);
    return await response.value();
  }

  /**
   * The stands of one of your places: kind plot (the showroom standing on it; none = no stands) or showroom. Same fields as /api/v1/world/stands/shop.
   */
  async getWorldStandRaw(requestParameters: GetWorldStandRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStandResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling getWorldStand.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldStand.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/world/stands/{kind}/{id}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStandResponseFromJSON(jsonValue));
  }

  /**
   * The stands of one of your places: kind plot (the showroom standing on it; none = no stands) or showroom. Same fields as /api/v1/world/stands/shop.
   */
  async getWorldStand(requestParameters: GetWorldStandRequest, initOverrides?: RequestInit): Promise<GetWorldStandResponse> {
    const response = await this.getWorldStandRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The stands of your shop (its primary showroom\'s visible fixtures, in order): index (what a drop\'s world.boothSpotIndex stores), name, display, units and capacity, whether another of your drops already stands there (takenBy) and priceCents (null: your own place costs nothing extra).
   */
  async getWorldStandShopRaw(requestParameters: GetWorldStandShopRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStandResponse>> {
    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/world/stands/shop`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStandResponseFromJSON(jsonValue));
  }

  /**
   * The stands of your shop (its primary showroom\'s visible fixtures, in order): index (what a drop\'s world.boothSpotIndex stores), name, display, units and capacity, whether another of your drops already stands there (takenBy) and priceCents (null: your own place costs nothing extra).
   */
  async getWorldStandShop(requestParameters: GetWorldStandShopRequest = {}, initOverrides?: RequestInit): Promise<GetWorldStandResponse> {
    const response = await this.getWorldStandShopRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A street\'s fund: the CBX property payments on its plots over the last four weeks, and the street events it unlocked.
   */
  async getWorldStreetFundRaw(requestParameters: GetWorldStreetFundRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStreetFundResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldStreetFund.');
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
      path: `/v1/world/streets/{slug}/fund`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStreetFundResponseFromJSON(jsonValue));
  }

  /**
   * A street\'s fund: the CBX property payments on its plots over the last four weeks, and the street events it unlocked.
   */
  async getWorldStreetFund(requestParameters: GetWorldStreetFundRequest, initOverrides?: RequestInit): Promise<GetWorldStreetFundResponse> {
    const response = await this.getWorldStreetFundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A street your store owns: tenants, applications, upkeep, look, fund, and the owning `store`.
   */
  async getWorldStreetOwnedRaw(requestParameters: GetWorldStreetOwnedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStreetOwnedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldStreetOwned.');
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
      path: `/v1/world/streets/owned/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStreetOwnedResponseFromJSON(jsonValue));
  }

  /**
   * A street your store owns: tenants, applications, upkeep, look, fund, and the owning `store`.
   */
  async getWorldStreetOwned(requestParameters: GetWorldStreetOwnedRequest, initOverrides?: RequestInit): Promise<GetWorldStreetOwnedResponse> {
    const response = await this.getWorldStreetOwnedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Plot numbers on the street you are trespassed from.
   */
  async getWorldStreetTrespassBarrierRaw(requestParameters: GetWorldStreetTrespassBarrierRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStreetTrespassBarrierResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWorldStreetTrespassBarrier.');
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
      path: `/v1/world/streets/{slug}/trespass-barriers`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStreetTrespassBarrierResponseFromJSON(jsonValue));
  }

  /**
   * Plot numbers on the street you are trespassed from.
   */
  async getWorldStreetTrespassBarrier(requestParameters: GetWorldStreetTrespassBarrierRequest, initOverrides?: RequestInit): Promise<GetWorldStreetTrespassBarrierResponse> {
    const response = await this.getWorldStreetTrespassBarrierRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Time Trials course\'s boards, as the board beside it in the Commons shows them: data.course, week, weekly (this week\'s ten fastest: rank, name, short, named, ms, at) and allTime (the ten fastest ever, each person once). A name shows only for somebody who chose to be seen by name in the world; everyone else is \"A player\". 404 for an unknown course; course 1 is commons-loop.
   */
  async getWorldTrialLeaderboardRaw(requestParameters: GetWorldTrialLeaderboardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldTrialLeaderboardResponse>> {
    if (requestParameters.course === null || requestParameters.course === undefined) {
      throw new runtime.RequiredError('course','Required parameter requestParameters.course was null or undefined when calling getWorldTrialLeaderboard.');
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
      path: `/v1/world/trials/{course}/leaderboard`.replace(`{${"course"}}`, encodeURIComponent(String(requestParameters.course))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldTrialLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * A Time Trials course\'s boards, as the board beside it in the Commons shows them: data.course, week, weekly (this week\'s ten fastest: rank, name, short, named, ms, at) and allTime (the ten fastest ever, each person once). A name shows only for somebody who chose to be seen by name in the world; everyone else is \"A player\". 404 for an unknown course; course 1 is commons-loop.
   */
  async getWorldTrialLeaderboard(requestParameters: GetWorldTrialLeaderboardRequest, initOverrides?: RequestInit): Promise<GetWorldTrialLeaderboardResponse> {
    const response = await this.getWorldTrialLeaderboardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Hoverboard Time Trials bests: data.week (its Monday, YYYY-MM-DD, UTC) and courses, each with course (id, name, parMs, rings, lengthM), week (your best lap this week in ms, your place on the weekly board, laps finished, and the split at each ring) or null, and allTime (your best ever in ms, your place on the all-time board, when) or null. Laps are timed by Crossly from where it saw you ride in the world; nothing here writes one.
   */
  async getWorldTrialMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldTrialMineResponse>> {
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
      path: `/v1/world/trials/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldTrialMineResponseFromJSON(jsonValue));
  }

  /**
   * Your Hoverboard Time Trials bests: data.week (its Monday, YYYY-MM-DD, UTC) and courses, each with course (id, name, parMs, rings, lengthM), week (your best lap this week in ms, your place on the weekly board, laps finished, and the split at each ring) or null, and allTime (your best ever in ms, your place on the all-time board, when) or null. Laps are timed by Crossly from where it saw you ride in the world; nothing here writes one.
   */
  async getWorldTrialMine(initOverrides?: RequestInit): Promise<GetWorldTrialMineResponse> {
    const response = await this.getWorldTrialMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * What a hall costs for those days (startsOn, endsOn), the full-refund date, and whether it is free.
   */
  async getWorldVenueQuoteRaw(requestParameters: GetWorldVenueQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldVenueQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWorldVenueQuote.');
    }

    if (requestParameters.startsOn === null || requestParameters.startsOn === undefined) {
      throw new runtime.RequiredError('startsOn','Required parameter requestParameters.startsOn was null or undefined when calling getWorldVenueQuote.');
    }

    if (requestParameters.endsOn === null || requestParameters.endsOn === undefined) {
      throw new runtime.RequiredError('endsOn','Required parameter requestParameters.endsOn was null or undefined when calling getWorldVenueQuote.');
    }

    const queryParameters: any = {};

    if (requestParameters.startsOn !== undefined) {
      queryParameters['startsOn'] = requestParameters.startsOn;
    }

    if (requestParameters.endsOn !== undefined) {
      queryParameters['endsOn'] = requestParameters.endsOn;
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
      path: `/v1/world/venues/{id}/quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldVenueQuoteResponseFromJSON(jsonValue));
  }

  /**
   * What a hall costs for those days (startsOn, endsOn), the full-refund date, and whether it is free.
   */
  async getWorldVenueQuote(requestParameters: GetWorldVenueQuoteRequest, initOverrides?: RequestInit): Promise<GetWorldVenueQuoteResponse> {
    const response = await this.getWorldVenueQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every balance you hold in Crossly World, read-only: bucksCents (Crossly Bucks, cents); cbx (available, decimals, and the three CBX balances kept apart as base-unit STRINGS -- granted (spend here only), earned (withdrawable once matured), connected (a delegation ceiling on your own wallet, not cash on hand) -- plus pendingCents of cashback not yet matured); cosm (available, decimals, baseUnits string). available:false means that currency is not provisioned on this deployment, not that you hold none.
   */
  async getWorldWalletRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldWalletResponse>> {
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
      path: `/v1/world/wallet`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldWalletResponseFromJSON(jsonValue));
  }

  /**
   * Every balance you hold in Crossly World, read-only: bucksCents (Crossly Bucks, cents); cbx (available, decimals, and the three CBX balances kept apart as base-unit STRINGS -- granted (spend here only), earned (withdrawable once matured), connected (a delegation ceiling on your own wallet, not cash on hand) -- plus pendingCents of cashback not yet matured); cosm (available, decimals, baseUnits string). available:false means that currency is not provisioned on this deployment, not that you hold none.
   */
  async getWorldWallet(initOverrides?: RequestInit): Promise<GetWorldWalletResponse> {
    const response = await this.getWorldWalletRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Wishing Fountain in the Commons: data.day (today, UTC), today (wishes everyone has made today) and mine (madeToday, days -- how many days you have wished on, the Wishmaker pin comes at 7 -- and nextAt, when tomorrow\'s wish opens). One wish a day; a wish is made by tossing a coin at the fountain in Crossly World, never over the API, and nothing is spent.
   */
  async getWorldWishRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldWishResponse>> {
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
      path: `/v1/world/wishes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldWishResponseFromJSON(jsonValue));
  }

  /**
   * The Wishing Fountain in the Commons: data.day (today, UTC), today (wishes everyone has made today) and mine (madeToday, days -- how many days you have wished on, the Wishmaker pin comes at 7 -- and nextAt, when tomorrow\'s wish opens). One wish a day; a wish is made by tossing a coin at the fountain in Crossly World, never over the API, and nothing is spent.
   */
  async getWorldWish(initOverrides?: RequestInit): Promise<GetWorldWishResponse> {
    const response = await this.getWorldWishRaw(initOverrides);
    return await response.value();
  }

  /**
   * What your shifts paid, by rail.
   */
  async getWorldWorkEarningRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldWorkEarningResponse>> {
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
      path: `/v1/world/work/earnings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldWorkEarningResponseFromJSON(jsonValue));
  }

  /**
   * What your shifts paid, by rail.
   */
  async getWorldWorkEarning(initOverrides?: RequestInit): Promise<GetWorldWorkEarningResponse> {
    const response = await this.getWorldWorkEarningRaw(initOverrides);
    return await response.value();
  }

  /**
   * Where you work: your seats, applications and your teams’ open jobs.
   */
  async getWorldWorkMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldWorkMineResponse>> {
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
      path: `/v1/world/work/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldWorkMineResponseFromJSON(jsonValue));
  }

  /**
   * Where you work: your seats, applications and your teams’ open jobs.
   */
  async getWorldWorkMine(initOverrides?: RequestInit): Promise<GetWorldWorkMineResponse> {
    const response = await this.getWorldWorkMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your fee-back coupons from house-game wins: Bucks paid out of the fee on your next market purchase.
   */
  async listGameCouponsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGameCouponsResponse>> {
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
      path: `/v1/games/coupons`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGameCouponsResponseFromJSON(jsonValue));
  }

  /**
   * Your fee-back coupons from house-game wins: Bucks paid out of the fee on your next market purchase.
   */
  async listGameCoupons(initOverrides?: RequestInit): Promise<ListGameCouponsResponse> {
    const response = await this.listGameCouponsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search this store\'s in-stock items (title, brand, SKU) to put on a fixture or in a window slot; each with listed / passport / multi_unit badges.
   */
  async listShowroomItemSearchRaw(requestParameters: ListShowroomItemSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListShowroomItemSearchResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listShowroomItemSearch.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.brand !== undefined) {
      queryParameters['brand'] = requestParameters.brand;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.condition !== undefined) {
      queryParameters['condition'] = requestParameters.condition;
    }

    if (requestParameters.listed !== undefined) {
      queryParameters['listed'] = requestParameters.listed;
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
      path: `/v1/showrooms/{id}/item-search`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListShowroomItemSearchResponseFromJSON(jsonValue));
  }

  /**
   * Search this store\'s in-stock items (title, brand, SKU) to put on a fixture or in a window slot; each with listed / passport / multi_unit badges.
   */
  async listShowroomItemSearch(requestParameters: ListShowroomItemSearchRequest, initOverrides?: RequestInit): Promise<ListShowroomItemSearchResponse> {
    const response = await this.listShowroomItemSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store\'s showrooms, primary first: name, visibility, auto-include, pinned items, fixtures, billing and the plots each stands on.
   */
  async listShowroomsRaw(requestParameters: ListShowroomsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListShowroomsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/showrooms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListShowroomsResponseFromJSON(jsonValue));
  }

  /**
   * Your store\'s showrooms, primary first: name, visibility, auto-include, pinned items, fixtures, billing and the plots each stands on.
   */
  async listShowrooms(requestParameters: ListShowroomsRequest = {}, initOverrides?: RequestInit): Promise<ListShowroomsResponse> {
    const response = await this.listShowroomsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Plots offered for lease on every street, cheapest first: address, weekly rent and maintenance in CENTS.
   */
  async listSpatialLeasesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialLeasesResponse>> {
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
      path: `/v1/spatial/leases`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialLeasesResponseFromJSON(jsonValue));
  }

  /**
   * Plots offered for lease on every street, cheapest first: address, weekly rent and maintenance in CENTS.
   */
  async listSpatialLeases(initOverrides?: RequestInit): Promise<ListSpatialLeasesResponse> {
    const response = await this.listSpatialLeasesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Everyone who can currently walk into one of your rooms, and unused invites. Never returns codes.
   */
  async listSpatialSceneGrantsRaw(requestParameters: ListSpatialSceneGrantsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialSceneGrantsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listSpatialSceneGrants.');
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
      path: `/v1/spatial/scenes/{id}/grants`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialSceneGrantsResponseFromJSON(jsonValue));
  }

  /**
   * Everyone who can currently walk into one of your rooms, and unused invites. Never returns codes.
   */
  async listSpatialSceneGrants(requestParameters: ListSpatialSceneGrantsRequest, initOverrides?: RequestInit): Promise<ListSpatialSceneGrantsResponse> {
    const response = await this.listSpatialSceneGrantsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stock not yet on a shelf in a warehouse room you can arrange (q filters by title).
   */
  async listSpatialSceneWarehouseUnplacedRaw(requestParameters: ListSpatialSceneWarehouseUnplacedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialSceneWarehouseUnplacedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listSpatialSceneWarehouseUnplaced.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/spatial/scenes/{id}/warehouse/unplaced`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialSceneWarehouseUnplacedResponseFromJSON(jsonValue));
  }

  /**
   * Stock not yet on a shelf in a warehouse room you can arrange (q filters by title).
   */
  async listSpatialSceneWarehouseUnplaced(requestParameters: ListSpatialSceneWarehouseUnplacedRequest, initOverrides?: RequestInit): Promise<ListSpatialSceneWarehouseUnplacedResponse> {
    const response = await this.listSpatialSceneWarehouseUnplacedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rooms other people let you into.
   */
  async listSpatialSharedWithMeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialSharedWithMeResponse>> {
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
      path: `/v1/spatial/shared-with-me`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialSharedWithMeResponseFromJSON(jsonValue));
  }

  /**
   * Rooms other people let you into.
   */
  async listSpatialSharedWithMe(initOverrides?: RequestInit): Promise<ListSpatialSharedWithMeResponse> {
    const response = await this.listSpatialSharedWithMeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Plots on a street offered for lease: weekly rent in CENTS and terms.
   */
  async listSpatialStreetLeasesRaw(requestParameters: ListSpatialStreetLeasesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialLeasesResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listSpatialStreetLeases.');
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
      path: `/v1/spatial/streets/{slug}/leases`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialLeasesResponseFromJSON(jsonValue));
  }

  /**
   * Plots on a street offered for lease: weekly rent in CENTS and terms.
   */
  async listSpatialStreetLeases(requestParameters: ListSpatialStreetLeasesRequest, initOverrides?: RequestInit): Promise<ListSpatialLeasesResponse> {
    const response = await this.listSpatialStreetLeasesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your AI attendant’s usage log.
   */
  async listWorldAttendantUsageRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldAttendantUsageResponse>> {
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
      path: `/v1/world/attendant/usage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldAttendantUsageResponseFromJSON(jsonValue));
  }

  /**
   * Your AI attendant’s usage log.
   */
  async listWorldAttendantUsage(initOverrides?: RequestInit): Promise<ListWorldAttendantUsageResponse> {
    const response = await this.listWorldAttendantUsageRaw(initOverrides);
    return await response.value();
  }

  /**
   * Everything you can verifiably wear (your Crossly purchase receipts), newest first: receiptId, item title, brand, size, image, catalog sku/variant, quantity, purchasedAt. Pass a receiptId to POST /v1/world/avatar/equip to put one on. limit 1-200, offset for paging.
   */
  async listWorldAvatarClosetRaw(requestParameters: ListWorldAvatarClosetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldAvatarClosetResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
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
      path: `/v1/world/avatar/closet`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldAvatarClosetResponseFromJSON(jsonValue));
  }

  /**
   * Everything you can verifiably wear (your Crossly purchase receipts), newest first: receiptId, item title, brand, size, image, catalog sku/variant, quantity, purchasedAt. Pass a receiptId to POST /v1/world/avatar/equip to put one on. limit 1-200, offset for paging.
   */
  async listWorldAvatarCloset(requestParameters: ListWorldAvatarClosetRequest = {}, initOverrides?: RequestInit): Promise<ListWorldAvatarClosetResponse> {
    const response = await this.listWorldAvatarClosetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Items of your OWN inventory you could wear into a room as a walking storefront: inventoryItemId, title, image and the slot it would go on. Pass an inventoryItemId to POST /v1/world/avatar/equip.
   */
  async listWorldAvatarStockRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldAvatarStockResponse>> {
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
      path: `/v1/world/avatar/stock`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldAvatarStockResponseFromJSON(jsonValue));
  }

  /**
   * Items of your OWN inventory you could wear into a room as a walking storefront: inventoryItemId, title, image and the slot it would go on. Pass an inventoryItemId to POST /v1/world/avatar/equip.
   */
  async listWorldAvatarStock(initOverrides?: RequestInit): Promise<ListWorldAvatarStockResponse> {
    const response = await this.listWorldAvatarStockRaw(initOverrides);
    return await response.value();
  }

  /**
   * Wearables you have authored as a designer: id, sku, name, slot, priceBaseUnits (COSM base units, a string), maxSupply, mintedCount, active (false until reviewed). meta.available is false when COSM is not provisioned here.
   */
  async listWorldAvatarWearablesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldAvatarWearablesResponse>> {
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
      path: `/v1/world/avatar/wearables`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldAvatarWearablesResponseFromJSON(jsonValue));
  }

  /**
   * Wearables you have authored as a designer: id, sku, name, slot, priceBaseUnits (COSM base units, a string), maxSupply, mintedCount, active (false until reviewed). meta.available is false when COSM is not provisioned here.
   */
  async listWorldAvatarWearables(initOverrides?: RequestInit): Promise<ListWorldAvatarWearablesResponse> {
    const response = await this.listWorldAvatarWearablesRaw(initOverrides);
    return await response.value();
  }

  /**
   * This week\'s best-dressed board (Monday-based), top ten: name, profile username and loves. Only people still choosing to be seen by name.
   */
  async listWorldBestDressedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldBestDressedResponse>> {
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
      path: `/v1/world/best-dressed`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldBestDressedResponseFromJSON(jsonValue));
  }

  /**
   * This week\'s best-dressed board (Monday-based), top ten: name, profile username and loves. Only people still choosing to be seen by name.
   */
  async listWorldBestDressed(initOverrides?: RequestInit): Promise<ListWorldBestDressedResponse> {
    const response = await this.listWorldBestDressedRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your capability declarations, in every review state (pending, live, rejected with the note from the reviewer).
   */
  async listWorldCapabilityDeclarationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldCapabilityDeclarationsResponse>> {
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
      path: `/v1/world/capabilities/declarations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldCapabilityDeclarationsResponseFromJSON(jsonValue));
  }

  /**
   * Your capability declarations, in every review state (pending, live, rejected with the note from the reviewer).
   */
  async listWorldCapabilityDeclarations(initOverrides?: RequestInit): Promise<ListWorldCapabilityDeclarationsResponse> {
    const response = await this.listWorldCapabilityDeclarationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The standings of a contest now: best score first (or lowest, for a time game), ties to whoever got there first.
   */
  async listWorldContestStandingsRaw(requestParameters: ListWorldContestStandingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldContestStandingsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWorldContestStandings.');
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
      path: `/v1/world/contests/{id}/standings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldContestStandingsResponseFromJSON(jsonValue));
  }

  /**
   * The standings of a contest now: best score first (or lowest, for a time game), ties to whoever got there first.
   */
  async listWorldContestStandings(requestParameters: ListWorldContestStandingsRequest, initOverrides?: RequestInit): Promise<ListWorldContestStandingsResponse> {
    const response = await this.listWorldContestStandingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open skill contests on Crossly World games, soonest ending first: entry mode (free, sponsored, paid) and prizes.
   */
  async listWorldContestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldContestsResponse>> {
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
      path: `/v1/world/contests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldContestsResponseFromJSON(jsonValue));
  }

  /**
   * Open skill contests on Crossly World games, soonest ending first: entry mode (free, sponsored, paid) and prizes.
   */
  async listWorldContests(initOverrides?: RequestInit): Promise<ListWorldContestsResponse> {
    const response = await this.listWorldContestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The host roster: who applied, who was invited, who is coming (by shop handle). Host only; 404 otherwise.
   */
  async listWorldConventionExhibitorsRaw(requestParameters: ListWorldConventionExhibitorsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldConventionExhibitorsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWorldConventionExhibitors.');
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
      path: `/v1/world/conventions/{id}/exhibitors`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldConventionExhibitorsResponseFromJSON(jsonValue));
  }

  /**
   * The host roster: who applied, who was invited, who is coming (by shop handle). Host only; 404 otherwise.
   */
  async listWorldConventionExhibitors(requestParameters: ListWorldConventionExhibitorsRequest, initOverrides?: RequestInit): Promise<ListWorldConventionExhibitorsResponse> {
    const response = await this.listWorldConventionExhibitorsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Convention messages you may read: the organiser all of them (?with=<userId> for one seller), an exhibitor theirs and the broadcasts.
   */
  async listWorldConventionMessagesRaw(requestParameters: ListWorldConventionMessagesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldConventionMessagesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWorldConventionMessages.');
    }

    const queryParameters: any = {};

    if (requestParameters._with !== undefined) {
      queryParameters['with'] = requestParameters._with;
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
      path: `/v1/world/conventions/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldConventionMessagesResponseFromJSON(jsonValue));
  }

  /**
   * Convention messages you may read: the organiser all of them (?with=<userId> for one seller), an exhibitor theirs and the broadcasts.
   */
  async listWorldConventionMessages(requestParameters: ListWorldConventionMessagesRequest, initOverrides?: RequestInit): Promise<ListWorldConventionMessagesResponse> {
    const response = await this.listWorldConventionMessagesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Conventions you host and conventions you are exhibiting at.
   */
  async listWorldConventionMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldConventionMineResponse>> {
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
      path: `/v1/world/conventions/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldConventionMineResponseFromJSON(jsonValue));
  }

  /**
   * Conventions you host and conventions you are exhibiting at.
   */
  async listWorldConventionMine(initOverrides?: RequestInit): Promise<ListWorldConventionMineResponse> {
    const response = await this.listWorldConventionMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Conventions open to sellers now or soon: title, room, dates, and how to get a table (invite, free, fee or revenue share).
   */
  async listWorldConventionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldConventionsResponse>> {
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
      path: `/v1/world/conventions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldConventionsResponseFromJSON(jsonValue));
  }

  /**
   * Conventions open to sellers now or soon: title, room, dates, and how to get a table (invite, free, fee or revenue share).
   */
  async listWorldConventions(initOverrides?: RequestInit): Promise<ListWorldConventionsResponse> {
    const response = await this.listWorldConventionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The active cosmetics catalogue, optionally by tier (premium | earned | stake_exclusive) or slot: sku, name, slot, tier, priceCents (premium only), priceBaseUnits (earned only, COSM base units string), supply, fusable, preview and what it unlocks. Read-only: cosmetics are bought on crossly.net. meta.available / meta.decimals.
   */
  async listWorldCosmCosmeticsRaw(requestParameters: ListWorldCosmCosmeticsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmCosmeticsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.tier !== undefined) {
      queryParameters['tier'] = requestParameters.tier;
    }

    if (requestParameters.slot !== undefined) {
      queryParameters['slot'] = requestParameters.slot;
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
      path: `/v1/world/cosm/cosmetics`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmCosmeticsResponseFromJSON(jsonValue));
  }

  /**
   * The active cosmetics catalogue, optionally by tier (premium | earned | stake_exclusive) or slot: sku, name, slot, tier, priceCents (premium only), priceBaseUnits (earned only, COSM base units string), supply, fusable, preview and what it unlocks. Read-only: cosmetics are bought on crossly.net. meta.available / meta.decimals.
   */
  async listWorldCosmCosmetics(requestParameters: ListWorldCosmCosmeticsRequest = {}, initOverrides?: RequestInit): Promise<ListCosmCosmeticsResponse> {
    const response = await this.listWorldCosmCosmeticsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your COSM designs in the world: popularity toward the free chain unlock a popular limited design earns, whether it is on chain, and your opt-out. Declare what a design does with chain cosm and the design id as the contract.
   */
  async listWorldCosmDesignsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldCosmDesignsResponse>> {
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
      path: `/v1/world/cosm/designs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldCosmDesignsResponseFromJSON(jsonValue));
  }

  /**
   * Your COSM designs in the world: popularity toward the free chain unlock a popular limited design earns, whether it is on chain, and your opt-out. Declare what a design does with chain cosm and the design id as the contract.
   */
  async listWorldCosmDesigns(initOverrides?: RequestInit): Promise<ListWorldCosmDesignsResponse> {
    const response = await this.listWorldCosmDesignsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Cosmetics you hold, newest first: ownershipId, cosmeticId, sku, name, slot, tier, how it was acquired, bound, edition number, acquiredAt and what it unlocks. Pass a cosmeticId to POST /v1/world/avatar/equip to wear one. meta.available.
   */
  async listWorldCosmInventoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldCosmInventoryResponse>> {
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
      path: `/v1/world/cosm/inventory`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldCosmInventoryResponseFromJSON(jsonValue));
  }

  /**
   * Cosmetics you hold, newest first: ownershipId, cosmeticId, sku, name, slot, tier, how it was acquired, bound, edition number, acquiredAt and what it unlocks. Pass a cosmeticId to POST /v1/world/avatar/equip to wear one. meta.available.
   */
  async listWorldCosmInventory(initOverrides?: RequestInit): Promise<ListWorldCosmInventoryResponse> {
    const response = await this.listWorldCosmInventoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Decor Shop: every active cosmetic grouped by surface (avatar | home | shop | stall | street) and slot -- name, tier, priceCents (premium: the dollar price, paid in CBX at spot) or priceBaseUnits (earned: COSM, base-unit string), edition supply and remaining, tint swatch, preview, what it unlocks, owned + your edition number, and buyWith. Read-only: buying and minting happen on crossly.net/shop/decor. meta.available, meta.mint {open, reason}, meta.cbx {open, reason} (CBX opens at mint), meta.balances (your COSM and CBX, base-unit strings), meta.surfaces. Never sold by card.
   */
  async listWorldDecorCatalogueRaw(requestParameters: ListWorldDecorCatalogueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorCatalogueResponse>> {
    const queryParameters: any = {};

    if (requestParameters.surface !== undefined) {
      queryParameters['surface'] = requestParameters.surface;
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
      path: `/v1/world/decor/catalogue`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorCatalogueResponseFromJSON(jsonValue));
  }

  /**
   * The Decor Shop: every active cosmetic grouped by surface (avatar | home | shop | stall | street) and slot -- name, tier, priceCents (premium: the dollar price, paid in CBX at spot) or priceBaseUnits (earned: COSM, base-unit string), edition supply and remaining, tint swatch, preview, what it unlocks, owned + your edition number, and buyWith. Read-only: buying and minting happen on crossly.net/shop/decor. meta.available, meta.mint {open, reason}, meta.cbx {open, reason} (CBX opens at mint), meta.balances (your COSM and CBX, base-unit strings), meta.surfaces. Never sold by card.
   */
  async listWorldDecorCatalogue(requestParameters: ListWorldDecorCatalogueRequest = {}, initOverrides?: RequestInit): Promise<ListWorldDecorCatalogueResponse> {
    const response = await this.listWorldDecorCatalogueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your decor designs and their review state. available is false until COSM is provisioned.
   */
  async listWorldDecorDesignsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorDesignsResponse>> {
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
      path: `/v1/world/decor/designs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorDesignsResponseFromJSON(jsonValue));
  }

  /**
   * Your decor designs and their review state. available is false until COSM is provisioned.
   */
  async listWorldDecorDesigns(initOverrides?: RequestInit): Promise<ListWorldDecorDesignsResponse> {
    const response = await this.listWorldDecorDesignsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your decor as an INVENTORY. Decor is a quantity: every copy is one unit -- a placed prop (home_prop, prop) uses one per placement, a finish (wallpaper, floor, theme, shopfront, facade, sign style, street lamp/banner/paving/arch, booth canopy/pattern/lights/counter) one per space it dresses; free values are unlimited. Per item: key, value, pair (key:value), name, sku, surface, placeable, tint, owned, placed, available, placements [{ space { kind: home | shop | stall | street, id, name }, count }], copies [{ ownershipId, editionNumber }]. meta.available, meta.spaces (every space you dress). Read-only: placing and retracting happen in the app or on crossly.net.
   */
  async listWorldDecorInventoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorInventoryResponse>> {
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
      path: `/v1/world/decor/inventory`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorInventoryResponseFromJSON(jsonValue));
  }

  /**
   * Your decor as an INVENTORY. Decor is a quantity: every copy is one unit -- a placed prop (home_prop, prop) uses one per placement, a finish (wallpaper, floor, theme, shopfront, facade, sign style, street lamp/banner/paving/arch, booth canopy/pattern/lights/counter) one per space it dresses; free values are unlimited. Per item: key, value, pair (key:value), name, sku, surface, placeable, tint, owned, placed, available, placements [{ space { kind: home | shop | stall | street, id, name }, count }], copies [{ ownershipId, editionNumber }]. meta.available, meta.spaces (every space you dress). Read-only: placing and retracting happen in the app or on crossly.net.
   */
  async listWorldDecorInventory(initOverrides?: RequestInit): Promise<ListWorldDecorInventoryResponse> {
    const response = await this.listWorldDecorInventoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Decor copies other people are reselling (asks in COSM); optional pair filter. Read only: listing and buying stay on crossly.net.
   */
  async listWorldDecorMarketRaw(requestParameters: ListWorldDecorMarketRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorMarketResponse>> {
    const queryParameters: any = {};

    if (requestParameters.pair !== undefined) {
      queryParameters['pair'] = requestParameters.pair;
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
      path: `/v1/world/decor/market`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorMarketResponseFromJSON(jsonValue));
  }

  /**
   * Decor copies other people are reselling (asks in COSM); optional pair filter. Read only: listing and buying stay on crossly.net.
   */
  async listWorldDecorMarket(requestParameters: ListWorldDecorMarketRequest = {}, initOverrides?: RequestInit): Promise<ListWorldDecorMarketResponse> {
    const response = await this.listWorldDecorMarketRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decor you hold AND decor you have minted to your wallet, newest first: ownershipId, cosmeticId, sku, name, surface, slot, tier, acquiredVia, bound, editionNumber of maxSupply, mintState (held | minting | minted), mintAddress, mintable, and what it unlocks. meta.available, meta.mint.
   */
  async listWorldDecorMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorMineResponse>> {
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
      path: `/v1/world/decor/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorMineResponseFromJSON(jsonValue));
  }

  /**
   * Decor you hold AND decor you have minted to your wallet, newest first: ownershipId, cosmeticId, sku, name, surface, slot, tier, acquiredVia, bound, editionNumber of maxSupply, mintState (held | minting | minted), mintAddress, mintable, and what it unlocks. meta.available, meta.mint.
   */
  async listWorldDecorMine(initOverrides?: RequestInit): Promise<ListWorldDecorMineResponse> {
    const response = await this.listWorldDecorMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your stall bookings, to dress their booths.
   */
  async listWorldDecorStallsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStallMineResponse>> {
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
      path: `/v1/world/decor/stalls`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStallMineResponseFromJSON(jsonValue));
  }

  /**
   * Your stall bookings, to dress their booths.
   */
  async listWorldDecorStalls(initOverrides?: RequestInit): Promise<ListStallMineResponse> {
    const response = await this.listWorldDecorStallsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Streets you may dress.
   */
  async listWorldDecorStreetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDecorStreetsResponse>> {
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
      path: `/v1/world/decor/streets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDecorStreetsResponseFromJSON(jsonValue));
  }

  /**
   * Streets you may dress.
   */
  async listWorldDecorStreets(initOverrides?: RequestInit): Promise<ListWorldDecorStreetsResponse> {
    const response = await this.listWorldDecorStreetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your friends (mutual follows) for direct messages: each with userId, name, the last line between you (text, at, mine) or null, and how many of theirs you have not read; most recent first.
   */
  async listWorldDmsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldDmsResponse>> {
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
      path: `/v1/world/dms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldDmsResponseFromJSON(jsonValue));
  }

  /**
   * Your friends (mutual follows) for direct messages: each with userId, name, the last line between you (text, at, mine) or null, and how many of theirs you have not read; most recent first.
   */
  async listWorldDms(initOverrides?: RequestInit): Promise<ListWorldDmsResponse> {
    const response = await this.listWorldDmsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The public rooms of people you follow, to walk into.
   */
  async listWorldFollowingRoomsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldFollowingRoomsResponse>> {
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
      path: `/v1/world/following/rooms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldFollowingRoomsResponseFromJSON(jsonValue));
  }

  /**
   * The public rooms of people you follow, to walk into.
   */
  async listWorldFollowingRooms(initOverrides?: RequestInit): Promise<ListWorldFollowingRoomsResponse> {
    const response = await this.listWorldFollowingRoomsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Everybody you follow in Crossly World, newest first, each with mutual: true when they follow you back (a friend).
   */
  async listWorldFollowsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldFollowsResponse>> {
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
      path: `/v1/world/follows`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldFollowsResponseFromJSON(jsonValue));
  }

  /**
   * Everybody you follow in Crossly World, newest first, each with mutual: true when they follow you back (a friend).
   */
  async listWorldFollows(initOverrides?: RequestInit): Promise<ListWorldFollowsResponse> {
    const response = await this.listWorldFollowsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your friends in Crossly World right now, and where (when they share it).
   */
  async listWorldFriendHereRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldFriendsResponse>> {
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
      path: `/v1/world/friends/here`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldFriendsResponseFromJSON(jsonValue));
  }

  /**
   * Your friends in Crossly World right now, and where (when they share it).
   */
  async listWorldFriendHere(initOverrides?: RequestInit): Promise<ListWorldFriendsResponse> {
    const response = await this.listWorldFriendHereRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your friends (mutual follows), each with the PUBLIC room they are in right now when they chose to be seen by name there (else null), and their home address slug when they let friends visit. Invisible and anonymous friends are never located.
   */
  async listWorldFriendsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldFriendsResponse>> {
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
      path: `/v1/world/friends`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldFriendsResponseFromJSON(jsonValue));
  }

  /**
   * Your friends (mutual follows), each with the PUBLIC room they are in right now when they chose to be seen by name there (else null), and their home address slug when they let friends visit. Invisible and anonymous friends are never located.
   */
  async listWorldFriends(initOverrides?: RequestInit): Promise<ListWorldFriendsResponse> {
    const response = await this.listWorldFriendsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Store sales of one of your game packages, newest first: item, price paid, edition, when. Never who bought. Cursor-paged: pass pagination.nextCursor back as ?cursor=.
   */
  async listWorldGamePackageReceiptsRaw(requestParameters: ListWorldGamePackageReceiptsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldGamePackageReceiptsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWorldGamePackageReceipts.');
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
      path: `/v1/world/games/packages/{id}/receipts`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldGamePackageReceiptsResponseFromJSON(jsonValue));
  }

  /**
   * Store sales of one of your game packages, newest first: item, price paid, edition, when. Never who bought. Cursor-paged: pass pagination.nextCursor back as ?cursor=.
   */
  async listWorldGamePackageReceipts(requestParameters: ListWorldGamePackageReceiptsRequest, initOverrides?: RequestInit): Promise<ListWorldGamePackageReceiptsResponse> {
    const response = await this.listWorldGamePackageReceiptsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your game packages, each with its latest version and review state.
   */
  async listWorldGamePackagesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldGamePackagesResponse>> {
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
      path: `/v1/world/games/packages`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldGamePackagesResponseFromJSON(jsonValue));
  }

  /**
   * Your game packages, each with its latest version and review state.
   */
  async listWorldGamePackages(initOverrides?: RequestInit): Promise<ListWorldGamePackagesResponse> {
    const response = await this.listWorldGamePackagesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rewards you won in games: granted, or recorded as unfunded for COSM and CBX (a game prints no value).
   */
  async listWorldGameRewardsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldGameRewardsResponse>> {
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
      path: `/v1/world/games/rewards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldGameRewardsResponseFromJSON(jsonValue));
  }

  /**
   * Rewards you won in games: granted, or recorded as unfunded for COSM and CBX (a game prints no value).
   */
  async listWorldGameRewards(initOverrides?: RequestInit): Promise<ListWorldGameRewardsResponse> {
    const response = await this.listWorldGameRewardsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Game Directory: every live, reviewed game package with its players, places, rewards, contests and the piece people place.
   */
  async listWorldGamesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldGamesResponse>> {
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
      path: `/v1/world/games`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldGamesResponseFromJSON(jsonValue));
  }

  /**
   * The Game Directory: every live, reviewed game package with its players, places, rewards, contests and the piece people place.
   */
  async listWorldGames(initOverrides?: RequestInit): Promise<ListWorldGamesResponse> {
    const response = await this.listWorldGamesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Homes whose owner made you a co-builder.
   */
  async listWorldHomeBuildingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldHomeBuildingResponse>> {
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
      path: `/v1/world/home/building`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldHomeBuildingResponseFromJSON(jsonValue));
  }

  /**
   * Homes whose owner made you a co-builder.
   */
  async listWorldHomeBuilding(initOverrides?: RequestInit): Promise<ListWorldHomeBuildingResponse> {
    const response = await this.listWorldHomeBuildingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Interactive objects: every piece that runs a shared script in a room (first-party and approved creator designs). Per item: model (the piece key a home layout or boutique prop stores), decorValue (the home_prop value its SKU claims), source (first_party | creator), name, blurb, size [x, z] metres, fallbackMesh, cosmeticId (the SKU on the Decor Shop, null when not on sale) and version (a creator design: the approved version every copy runs). Read-only: buying is on crossly.net/shop/decor.
   */
  async listWorldInteractiveCatalogueRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldInteractiveCatalogueResponse>> {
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
      path: `/v1/world/interactive/catalogue`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldInteractiveCatalogueResponseFromJSON(jsonValue));
  }

  /**
   * Interactive objects: every piece that runs a shared script in a room (first-party and approved creator designs). Per item: model (the piece key a home layout or boutique prop stores), decorValue (the home_prop value its SKU claims), source (first_party | creator), name, blurb, size [x, z] metres, fallbackMesh, cosmeticId (the SKU on the Decor Shop, null when not on sale) and version (a creator design: the approved version every copy runs). Read-only: buying is on crossly.net/shop/decor.
   */
  async listWorldInteractiveCatalogue(initOverrides?: RequestInit): Promise<ListWorldInteractiveCatalogueResponse> {
    const response = await this.listWorldInteractiveCatalogueRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your interactive-object designs (MML documents you wrote), newest first: id, handle, name, footprint (s | m | l | f), tint, priceBaseUnits (COSM, base-unit string), maxSupply, model, decorValue, cosmeticId, liveVersion (the approved version every copy runs; null = none), withdrawnReason, archivedAt (you archived it: off sale, owned copies keep running; null = not archived), latestVersion { version, state: pending | approved | rejected | withdrawn | cancelled, decisionNote }, inReview. `archived`: exclude (default), include or only archived designs. Read-only: writing, previewing, submitting and archiving happen in the Creator Studio on crossly.net (/studio/creator/creations/interactive/new/edit).
   */
  async listWorldInteractiveDesignsRaw(requestParameters: ListWorldInteractiveDesignsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldInteractiveDesignsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.archived !== undefined) {
      queryParameters['archived'] = requestParameters.archived;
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
      path: `/v1/world/interactive/designs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldInteractiveDesignsResponseFromJSON(jsonValue));
  }

  /**
   * Your interactive-object designs (MML documents you wrote), newest first: id, handle, name, footprint (s | m | l | f), tint, priceBaseUnits (COSM, base-unit string), maxSupply, model, decorValue, cosmeticId, liveVersion (the approved version every copy runs; null = none), withdrawnReason, archivedAt (you archived it: off sale, owned copies keep running; null = not archived), latestVersion { version, state: pending | approved | rejected | withdrawn | cancelled, decisionNote }, inReview. `archived`: exclude (default), include or only archived designs. Read-only: writing, previewing, submitting and archiving happen in the Creator Studio on crossly.net (/studio/creator/creations/interactive/new/edit).
   */
  async listWorldInteractiveDesigns(requestParameters: ListWorldInteractiveDesignsRequest = {}, initOverrides?: RequestInit): Promise<ListWorldInteractiveDesignsResponse> {
    const response = await this.listWorldInteractiveDesignsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The public Job Board, filterable.
   */
  async listWorldJobBoardRaw(requestParameters: ListWorldJobBoardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldJobBoardResponse>> {
    const queryParameters: any = {};

    if (requestParameters.role !== undefined) {
      queryParameters['role'] = requestParameters.role;
    }

    if (requestParameters.rail !== undefined) {
      queryParameters['rail'] = requestParameters.rail;
    }

    if (requestParameters.basis !== undefined) {
      queryParameters['basis'] = requestParameters.basis;
    }

    if (requestParameters.place !== undefined) {
      queryParameters['place'] = requestParameters.place;
    }

    if (requestParameters.minPayCents !== undefined) {
      queryParameters['minPayCents'] = requestParameters.minPayCents;
    }

    if (requestParameters.minEmployerRep !== undefined) {
      queryParameters['minEmployerRep'] = requestParameters.minEmployerRep;
    }

    if (requestParameters.after !== undefined) {
      queryParameters['after'] = requestParameters.after;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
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
      path: `/v1/world/jobs/board`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldJobBoardResponseFromJSON(jsonValue));
  }

  /**
   * The public Job Board, filterable.
   */
  async listWorldJobBoard(requestParameters: ListWorldJobBoardRequest = {}, initOverrides?: RequestInit): Promise<ListWorldJobBoardResponse> {
    const response = await this.listWorldJobBoardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Shifts you posted for your rooms, with who claimed each and how it went.
   */
  async listWorldJobPostedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListJobShiftsResponse>> {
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
      path: `/v1/world/jobs/posted`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListJobShiftsResponseFromJSON(jsonValue));
  }

  /**
   * Shifts you posted for your rooms, with who claimed each and how it went.
   */
  async listWorldJobPosted(initOverrides?: RequestInit): Promise<ListJobShiftsResponse> {
    const response = await this.listWorldJobPostedRaw(initOverrides);
    return await response.value();
  }

  /**
   * Plots and streets for sale or rent in the Worlds Market.
   */
  async listWorldMarketRaw(requestParameters: ListWorldMarketRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldMarketResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.mode !== undefined) {
      queryParameters['mode'] = requestParameters.mode;
    }

    if (requestParameters.street !== undefined) {
      queryParameters['street'] = requestParameters.street;
    }

    if (requestParameters.theme !== undefined) {
      queryParameters['theme'] = requestParameters.theme;
    }

    if (requestParameters.minPrice !== undefined) {
      queryParameters['minPrice'] = requestParameters.minPrice;
    }

    if (requestParameters.maxPrice !== undefined) {
      queryParameters['maxPrice'] = requestParameters.maxPrice;
    }

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
    }

    if (requestParameters.traffic !== undefined) {
      queryParameters['traffic'] = requestParameters.traffic;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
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
      path: `/v1/world/market`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldMarketResponseFromJSON(jsonValue));
  }

  /**
   * Plots and streets for sale or rent in the Worlds Market.
   */
  async listWorldMarket(requestParameters: ListWorldMarketRequest = {}, initOverrides?: RequestInit): Promise<ListWorldMarketResponse> {
    const response = await this.listWorldMarketRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The street\'s for-sale and for-rent boards.
   */
  async listWorldMarketStreetSignsRaw(requestParameters: ListWorldMarketStreetSignsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldMarketStreetSignsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldMarketStreetSigns.');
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
      path: `/v1/world/market/streets/{slug}/signs`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldMarketStreetSignsResponseFromJSON(jsonValue));
  }

  /**
   * The street\'s for-sale and for-rent boards.
   */
  async listWorldMarketStreetSigns(requestParameters: ListWorldMarketStreetSignsRequest, initOverrides?: RequestInit): Promise<ListWorldMarketStreetSignsResponse> {
    const response = await this.listWorldMarketStreetSignsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your saved outfits (up to 6, oldest first): id, name, appearance (skin, hair, hairColour, eyes, build) and items -- each worn thing as the door it goes back on by (slot, door: cosmetic | receipt | stock, id, label). Put one on with POST /v1/world/outfits/:id/apply.
   */
  async listWorldOutfitsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldOutfitsResponse>> {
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
      path: `/v1/world/outfits`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldOutfitsResponseFromJSON(jsonValue));
  }

  /**
   * Your saved outfits (up to 6, oldest first): id, name, appearance (skin, hair, hairColour, eyes, build) and items -- each worn thing as the door it goes back on by (slot, door: cosmetic | receipt | stock, id, label). Put one on with POST /v1/world/outfits/:id/apply.
   */
  async listWorldOutfits(initOverrides?: RequestInit): Promise<ListWorldOutfitsResponse> {
    const response = await this.listWorldOutfitsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Who is banned from a place you own (your boutique or home).
   */
  async listWorldPlaceBansRaw(requestParameters: ListWorldPlaceBansRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceBansResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceBans.');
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
      path: `/v1/world/places/{slug}/bans`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceBansResponseFromJSON(jsonValue));
  }

  /**
   * Who is banned from a place you own (your boutique or home).
   */
  async listWorldPlaceBans(requestParameters: ListWorldPlaceBansRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceBansResponse> {
    const response = await this.listWorldPlaceBansRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The owner\'s bundle deals mapped onto this room\'s items (itemIds null = any N from the shop). The discount is decided at checkout.
   */
  async listWorldPlaceBundlesRaw(requestParameters: ListWorldPlaceBundlesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceBundlesResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceBundles.');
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
      path: `/v1/world/places/{slug}/bundles`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceBundlesResponseFromJSON(jsonValue));
  }

  /**
   * The owner\'s bundle deals mapped onto this room\'s items (itemIds null = any N from the shop). The discount is decided at checkout.
   */
  async listWorldPlaceBundles(requestParameters: ListWorldPlaceBundlesRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceBundlesResponse> {
    const response = await this.listWorldPlaceBundlesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The owner\'s collection rooms: one per category, brand and model they collect.
   */
  async listWorldPlaceCollectionsRaw(requestParameters: ListWorldPlaceCollectionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceCollectionsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceCollections.');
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
      path: `/v1/world/places/{slug}/collections`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceCollectionsResponseFromJSON(jsonValue));
  }

  /**
   * The owner\'s collection rooms: one per category, brand and model they collect.
   */
  async listWorldPlaceCollections(requestParameters: ListWorldPlaceCollectionsRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceCollectionsResponse> {
    const response = await this.listWorldPlaceCollectionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What is for sale in a public room: price, condition and stock, with market references. 404 when no such room is shared.
   */
  async listWorldPlaceOffersRaw(requestParameters: ListWorldPlaceOffersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceOffersResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceOffers.');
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
      path: `/v1/world/places/{slug}/offers`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceOffersResponseFromJSON(jsonValue));
  }

  /**
   * What is for sale in a public room: price, condition and stock, with market references. 404 when no such room is shared.
   */
  async listWorldPlaceOffers(requestParameters: ListWorldPlaceOffersRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceOffersResponse> {
    const response = await this.listWorldPlaceOffersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you have that someone here wants, and what is here that you want: matched on catalog ids.
   */
  async listWorldPlaceRadarRaw(requestParameters: ListWorldPlaceRadarRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceRadarResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceRadar.');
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
      path: `/v1/world/places/{slug}/radar`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceRadarResponseFromJSON(jsonValue));
  }

  /**
   * What you have that someone here wants, and what is here that you want: matched on catalog ids.
   */
  async listWorldPlaceRadar(requestParameters: ListWorldPlaceRadarRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceRadarResponse> {
    const response = await this.listWorldPlaceRadarRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The open trade tables in a place: who is sitting and what is laid on the mat.
   */
  async listWorldPlaceTradeTablesRaw(requestParameters: ListWorldPlaceTradeTablesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceTradeTablesResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceTradeTables.');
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
      path: `/v1/world/places/{slug}/trade-tables`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceTradeTablesResponseFromJSON(jsonValue));
  }

  /**
   * The open trade tables in a place: who is sitting and what is laid on the mat.
   */
  async listWorldPlaceTradeTables(requestParameters: ListWorldPlaceTradeTablesRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceTradeTablesResponse> {
    const response = await this.listWorldPlaceTradeTablesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Items in this room open to trades, each with its trade post path.
   */
  async listWorldPlaceTradesRaw(requestParameters: ListWorldPlaceTradesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPlaceTradesResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldPlaceTrades.');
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
      path: `/v1/world/places/{slug}/trades`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPlaceTradesResponseFromJSON(jsonValue));
  }

  /**
   * Items in this room open to trades, each with its trade post path.
   */
  async listWorldPlaceTrades(requestParameters: ListWorldPlaceTradesRequest, initOverrides?: RequestInit): Promise<ListWorldPlaceTradesResponse> {
    const response = await this.listWorldPlaceTradesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Promoted places in Crossly World: boosted showrooms and conventions (Sponsored, labelled \"Promoted\"), with the token to send when one is opened.
   */
  async listWorldPromotedRaw(requestParameters: ListWorldPromotedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPromotedResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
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
      path: `/v1/world/promoted`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPromotedResponseFromJSON(jsonValue));
  }

  /**
   * Promoted places in Crossly World: boosted showrooms and conventions (Sponsored, labelled \"Promoted\"), with the token to send when one is opened.
   */
  async listWorldPromoted(requestParameters: ListWorldPromotedRequest = {}, initOverrides?: RequestInit): Promise<ListWorldPromotedResponse> {
    const response = await this.listWorldPromotedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Plots your store owns or rents.
   */
  async listWorldPropertyPlotsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPropertyPlotsResponse>> {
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
      path: `/v1/world/property/plots`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPropertyPlotsResponseFromJSON(jsonValue));
  }

  /**
   * Plots your store owns or rents.
   */
  async listWorldPropertyPlots(initOverrides?: RequestInit): Promise<ListWorldPropertyPlotsResponse> {
    const response = await this.listWorldPropertyPlotsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Plots you rent out.
   */
  async listWorldPropertyRentalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPropertyRentalsResponse>> {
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
      path: `/v1/world/property/rentals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPropertyRentalsResponseFromJSON(jsonValue));
  }

  /**
   * Plots you rent out.
   */
  async listWorldPropertyRentals(initOverrides?: RequestInit): Promise<ListWorldPropertyRentalsResponse> {
    const response = await this.listWorldPropertyRentalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Plots you rent.
   */
  async listWorldPropertyRentingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPropertyRentalsResponse>> {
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
      path: `/v1/world/property/renting`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPropertyRentalsResponseFromJSON(jsonValue));
  }

  /**
   * Plots you rent.
   */
  async listWorldPropertyRenting(initOverrides?: RequestInit): Promise<ListWorldPropertyRentalsResponse> {
    const response = await this.listWorldPropertyRentingRaw(initOverrides);
    return await response.value();
  }

  /**
   * People your store has banned, owner-wide or from one showroom.
   */
  async listWorldPropertyTrespassedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPropertyTrespassedResponse>> {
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
      path: `/v1/world/property/trespassed`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPropertyTrespassedResponseFromJSON(jsonValue));
  }

  /**
   * People your store has banned, owner-wide or from one showroom.
   */
  async listWorldPropertyTrespassed(initOverrides?: RequestInit): Promise<ListWorldPropertyTrespassedResponse> {
    const response = await this.listWorldPropertyTrespassedRaw(initOverrides);
    return await response.value();
  }

  /**
   * Provenance trails: where in Crossly World your purchases were found, newest first (optionally ?listingIds=a,b -- platform listing ids). data: [{ platformListingId, slug (the listing public slug), kind (room | window | stall | space | drop | auction | worn | agent), place (its name, or null when gone), at, line -- e.g. \"Found at The Sneaker Vault, Oct 2026\" }]. Yours only.
   */
  async listWorldProvenanceRaw(requestParameters: ListWorldProvenanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldProvenanceResponse>> {
    const queryParameters: any = {};

    if (requestParameters.listingIds !== undefined) {
      queryParameters['listingIds'] = requestParameters.listingIds;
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
      path: `/v1/world/provenance`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldProvenanceResponseFromJSON(jsonValue));
  }

  /**
   * Provenance trails: where in Crossly World your purchases were found, newest first (optionally ?listingIds=a,b -- platform listing ids). data: [{ platformListingId, slug (the listing public slug), kind (room | window | stall | space | drop | auction | worn | agent), place (its name, or null when gone), at, line -- e.g. \"Found at The Sneaker Vault, Oct 2026\" }]. Yours only.
   */
  async listWorldProvenance(requestParameters: ListWorldProvenanceRequest = {}, initOverrides?: RequestInit): Promise<ListWorldProvenanceResponse> {
    const response = await this.listWorldProvenanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every world quest with your progress: key, the pin it earns, goal, target, count, done, colour. meta.wearing is the pin on your nameplate (or null); meta.streak your current and best daily visit streak. Progress only comes from what the server saw -- there is no write of it.
   */
  async listWorldQuestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldQuestsResponse>> {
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
      path: `/v1/world/quests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldQuestsResponseFromJSON(jsonValue));
  }

  /**
   * Every world quest with your progress: key, the pin it earns, goal, target, count, done, colour. meta.wearing is the pin on your nameplate (or null); meta.streak your current and best daily visit streak. Progress only comes from what the server saw -- there is no write of it.
   */
  async listWorldQuests(initOverrides?: RequestInit): Promise<ListWorldQuestsResponse> {
    const response = await this.listWorldQuestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Spaces you belong to.
   */
  async listWorldSpaceMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldSpacesResponse>> {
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
      path: `/v1/world/spaces/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldSpacesResponseFromJSON(jsonValue));
  }

  /**
   * Spaces you belong to.
   */
  async listWorldSpaceMine(initOverrides?: RequestInit): Promise<ListWorldSpacesResponse> {
    const response = await this.listWorldSpaceMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * As host or co-host, who asked to join.
   */
  async listWorldSpaceRequestsRaw(requestParameters: ListWorldSpaceRequestsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldSpaceRequestsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listWorldSpaceRequests.');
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
      path: `/v1/world/spaces/{slug}/requests`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldSpaceRequestsResponseFromJSON(jsonValue));
  }

  /**
   * As host or co-host, who asked to join.
   */
  async listWorldSpaceRequests(requestParameters: ListWorldSpaceRequestsRequest, initOverrides?: RequestInit): Promise<ListWorldSpaceRequestsResponse> {
    const response = await this.listWorldSpaceRequestsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live and upcoming events across Spaces (streets=1 and stage=1 add street and Main Stage events).
   */
  async listWorldSpaceWhatsOnRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldSpaceWhatsOnResponse>> {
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
      path: `/v1/world/spaces/whats-on`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldSpaceWhatsOnResponseFromJSON(jsonValue));
  }

  /**
   * Live and upcoming events across Spaces (streets=1 and stage=1 add street and Main Stage events).
   */
  async listWorldSpaceWhatsOn(initOverrides?: RequestInit): Promise<ListWorldSpaceWhatsOnResponse> {
    const response = await this.listWorldSpaceWhatsOnRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Spaces directory: seller-hosted clubs with a venue, members and events (optional venue filter).
   */
  async listWorldSpacesRaw(requestParameters: ListWorldSpacesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldSpacesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.venue !== undefined) {
      queryParameters['venue'] = requestParameters.venue;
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
      path: `/v1/world/spaces`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldSpacesResponseFromJSON(jsonValue));
  }

  /**
   * The Spaces directory: seller-hosted clubs with a venue, members and events (optional venue filter).
   */
  async listWorldSpaces(requestParameters: ListWorldSpacesRequest = {}, initOverrides?: RequestInit): Promise<ListWorldSpacesResponse> {
    const response = await this.listWorldSpacesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who applied to your postings, with their worker reputation.
   */
  async listWorldStaffApplicantsRaw(requestParameters: ListWorldStaffApplicantsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStaffApplicantsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.postingId !== undefined) {
      queryParameters['postingId'] = requestParameters.postingId;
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
      path: `/v1/world/staff/applicants`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStaffApplicantsResponseFromJSON(jsonValue));
  }

  /**
   * Who applied to your postings, with their worker reputation.
   */
  async listWorldStaffApplicants(requestParameters: ListWorldStaffApplicantsRequest = {}, initOverrides?: RequestInit): Promise<ListWorldStaffApplicantsResponse> {
    const response = await this.listWorldStaffApplicantsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Everyone working for you: your Settings team and public workers, with their seats.
   */
  async listWorldStaffPeopleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStaffPeopleResponse>> {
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
      path: `/v1/world/staff/people`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStaffPeopleResponseFromJSON(jsonValue));
  }

  /**
   * Everyone working for you: your Settings team and public workers, with their seats.
   */
  async listWorldStaffPeople(initOverrides?: RequestInit): Promise<ListWorldStaffPeopleResponse> {
    const response = await this.listWorldStaffPeopleRaw(initOverrides);
    return await response.value();
  }

  /**
   * The showrooms, stalls and conventions a job can be posted at, and the pay rails that are live.
   */
  async listWorldStaffPlacesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStaffPlacesResponse>> {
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
      path: `/v1/world/staff/places`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStaffPlacesResponseFromJSON(jsonValue));
  }

  /**
   * The showrooms, stalls and conventions a job can be posted at, and the pay rails that are live.
   */
  async listWorldStaffPlaces(initOverrides?: RequestInit): Promise<ListWorldStaffPlacesResponse> {
    const response = await this.listWorldStaffPlacesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your job postings, with their upcoming shifts.
   */
  async listWorldStaffPostingsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStaffPostingsResponse>> {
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
      path: `/v1/world/staff/postings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStaffPostingsResponseFromJSON(jsonValue));
  }

  /**
   * Your job postings, with their upcoming shifts.
   */
  async listWorldStaffPostings(initOverrides?: RequestInit): Promise<ListWorldStaffPostingsResponse> {
    const response = await this.listWorldStaffPostingsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your scheduled seats and who is on them.
   */
  async listWorldStaffShiftsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStaffShiftsResponse>> {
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
      path: `/v1/world/staff/shifts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStaffShiftsResponseFromJSON(jsonValue));
  }

  /**
   * Your scheduled seats and who is on them.
   */
  async listWorldStaffShifts(initOverrides?: RequestInit): Promise<ListWorldStaffShiftsResponse> {
    const response = await this.listWorldStaffShiftsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The longest current daily visit streaks (2+ days), top ten: name and days. Only people still choosing to be seen by name.
   */
  async listWorldStreaksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldStreaksResponse>> {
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
      path: `/v1/world/streaks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldStreaksResponseFromJSON(jsonValue));
  }

  /**
   * The longest current daily visit streaks (2+ days), top ten: name and days. Only people still choosing to be seen by name.
   */
  async listWorldStreaks(initOverrides?: RequestInit): Promise<ListWorldStreaksResponse> {
    const response = await this.listWorldStreaksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your trades and each item progress through the authentication gate (verified or failed).
   */
  async listWorldTradeMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldTradeMineResponse>> {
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
      path: `/v1/world/trades/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldTradeMineResponseFromJSON(jsonValue));
  }

  /**
   * Your trades and each item progress through the authentication gate (verified or failed).
   */
  async listWorldTradeMine(initOverrides?: RequestInit): Promise<ListWorldTradeMineResponse> {
    const response = await this.listWorldTradeMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your binder: unsold collection rows that are catalog items and may be laid on a trade mat -- key, variantId, condition, grade, portfolioId, name, image and valueCents (market value, cents).
   */
  async listWorldTradeTableBinderRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldTradeTableBinderResponse>> {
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
      path: `/v1/world/trade-tables/binder`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldTradeTableBinderResponseFromJSON(jsonValue));
  }

  /**
   * Your binder: unsold collection rows that are catalog items and may be laid on a trade mat -- key, variantId, condition, grade, portfolioId, name, image and valueCents (market value, cents).
   */
  async listWorldTradeTableBinder(initOverrides?: RequestInit): Promise<ListWorldTradeTableBinderResponse> {
    const response = await this.listWorldTradeTableBinderRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your open Trade Block trade listings a trade table can be opened on in the world, each with its items\' names.
   */
  async listWorldTradeTableListingsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldTradeTableListingsResponse>> {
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
      path: `/v1/world/trade-tables/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldTradeTableListingsResponseFromJSON(jsonValue));
  }

  /**
   * Your open Trade Block trade listings a trade table can be opened on in the world, each with its items\' names.
   */
  async listWorldTradeTableListings(initOverrides?: RequestInit): Promise<ListWorldTradeTableListingsResponse> {
    const response = await this.listWorldTradeTableListingsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Convention Center halls for rent: size, floor, booths, price per day, and the days already taken (from, to).
   */
  async listWorldVenuesRaw(requestParameters: ListWorldVenuesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldVenuesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/world/venues`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldVenuesResponseFromJSON(jsonValue));
  }

  /**
   * The Convention Center halls for rent: size, floor, booths, price per day, and the days already taken (from, to).
   */
  async listWorldVenues(requestParameters: ListWorldVenuesRequest = {}, initOverrides?: RequestInit): Promise<ListWorldVenuesResponse> {
    const response = await this.listWorldVenuesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the whole showroom layout (room, fixtures, placements, settings). Validated as a whole: every item must be this store\'s, every pin must fit its fixture, no two pins share a slot. Send If-Match (or expectedVersion) to refuse with 409 version_conflict if it changed meanwhile.
   */
  async updateShowroomRaw(requestParameters: UpdateShowroomOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateShowroomResponse>> {
    if (requestParameters.updateShowroomRequest === null || requestParameters.updateShowroomRequest === undefined) {
      throw new runtime.RequiredError('updateShowroomRequest','Required parameter requestParameters.updateShowroomRequest was null or undefined when calling updateShowroom.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showroom`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateShowroomRequestToJSON(requestParameters.updateShowroomRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Replace the whole showroom layout (room, fixtures, placements, settings). Validated as a whole: every item must be this store\'s, every pin must fit its fixture, no two pins share a slot. Send If-Match (or expectedVersion) to refuse with 409 version_conflict if it changed meanwhile.
   */
  async updateShowroom(requestParameters: UpdateShowroomOperationRequest, initOverrides?: RequestInit): Promise<UpdateShowroomResponse> {
    const response = await this.updateShowroomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply showroom ops in order, all or nothing: place, move, remove, fill (from a category / tag / brand / collection / search, in price, age, value or title order), sort, clear, add_fixture, update_fixture, remove_fixture, set_room, set_settings. Idempotent; refusals name the op (details.opIndex) with codes slot_occupied, item_not_in_store, fixture_capacity, unknown_fixture, unknown_display, version_conflict.
   */
  async updateShowroom2Raw(requestParameters: UpdateShowroom2OperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateShowroom2Response>> {
    if (requestParameters.updateShowroom2Request === null || requestParameters.updateShowroom2Request === undefined) {
      throw new runtime.RequiredError('updateShowroom2Request','Required parameter requestParameters.updateShowroom2Request was null or undefined when calling updateShowroom2.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showroom`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateShowroom2RequestToJSON(requestParameters.updateShowroom2Request),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateShowroom2ResponseFromJSON(jsonValue));
  }

  /**
   * Apply showroom ops in order, all or nothing: place, move, remove, fill (from a category / tag / brand / collection / search, in price, age, value or title order), sort, clear, add_fixture, update_fixture, remove_fixture, set_room, set_settings. Idempotent; refusals name the op (details.opIndex) with codes slot_occupied, item_not_in_store, fixture_capacity, unknown_fixture, unknown_display, version_conflict.
   */
  async updateShowroom2(requestParameters: UpdateShowroom2OperationRequest, initOverrides?: RequestInit): Promise<UpdateShowroom2Response> {
    const response = await this.updateShowroom2Raw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply ops to one showroom in order, all or nothing (the same ops as PATCH /api/v1/showroom).
   */
  async updateShowroom3Raw(requestParameters: UpdateShowroom3Request, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateShowroom2Response>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateShowroom3.');
    }

    if (requestParameters.updateShowroom2Request === null || requestParameters.updateShowroom2Request === undefined) {
      throw new runtime.RequiredError('updateShowroom2Request','Required parameter requestParameters.updateShowroom2Request was null or undefined when calling updateShowroom3.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showrooms/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateShowroom2RequestToJSON(requestParameters.updateShowroom2Request),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateShowroom2ResponseFromJSON(jsonValue));
  }

  /**
   * Apply ops to one showroom in order, all or nothing (the same ops as PATCH /api/v1/showroom).
   */
  async updateShowroom3(requestParameters: UpdateShowroom3Request, initOverrides?: RequestInit): Promise<UpdateShowroom2Response> {
    const response = await this.updateShowroom3Raw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace one showroom\'s whole layout. If-Match (or expectedVersion) refuses with 409 version_conflict on a concurrent edit.
   */
  async updateShowroomByIdRaw(requestParameters: UpdateShowroomByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateShowroomResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateShowroomById.');
    }

    if (requestParameters.updateShowroomRequest === null || requestParameters.updateShowroomRequest === undefined) {
      throw new runtime.RequiredError('updateShowroomRequest','Required parameter requestParameters.updateShowroomRequest was null or undefined when calling updateShowroomById.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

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
      path: `/v1/showrooms/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateShowroomRequestToJSON(requestParameters.updateShowroomRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateShowroomResponseFromJSON(jsonValue));
  }

  /**
   * Replace one showroom\'s whole layout. If-Match (or expectedVersion) refuses with 409 version_conflict on a concurrent edit.
   */
  async updateShowroomById(requestParameters: UpdateShowroomByIdRequest, initOverrides?: RequestInit): Promise<UpdateShowroomResponse> {
    const response = await this.updateShowroomByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Redecorate one of your rooms (wall, floor, lighting, trim...). Unknown keys are dropped; the response is what survived. `clear` lists keys to reset.
   */
  async updateSpatialSceneCosmeticRaw(requestParameters: UpdateSpatialSceneCosmeticRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialSceneCosmeticResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialSceneCosmetic.');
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
      path: `/v1/spatial/scenes/{id}/cosmetics`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialSceneCosmeticResponseFromJSON(jsonValue));
  }

  /**
   * Redecorate one of your rooms (wall, floor, lighting, trim...). Unknown keys are dropped; the response is what survived. `clear` lists keys to reset.
   */
  async updateSpatialSceneCosmetic(requestParameters: UpdateSpatialSceneCosmeticRequest, initOverrides?: RequestInit): Promise<UpdateSpatialSceneCosmeticResponse> {
    const response = await this.updateSpatialSceneCosmeticRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Move a rack in one of your warehouse rooms (position in metres).
   */
  async updateSpatialSceneNodeRaw(requestParameters: UpdateSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialSceneNodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialSceneNode.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling updateSpatialSceneNode.');
    }

    if (requestParameters.updateSpatialSceneNodeRequest === null || requestParameters.updateSpatialSceneNodeRequest === undefined) {
      throw new runtime.RequiredError('updateSpatialSceneNodeRequest','Required parameter requestParameters.updateSpatialSceneNodeRequest was null or undefined when calling updateSpatialSceneNode.');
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
      path: `/v1/spatial/scenes/{id}/nodes/{nodeId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSpatialSceneNodeRequestToJSON(requestParameters.updateSpatialSceneNodeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialSceneNodeResponseFromJSON(jsonValue));
  }

  /**
   * Move a rack in one of your warehouse rooms (position in metres).
   */
  async updateSpatialSceneNode(requestParameters: UpdateSpatialSceneNodeOperationRequest, initOverrides?: RequestInit): Promise<UpdateSpatialSceneNodeResponse> {
    const response = await this.updateSpatialSceneNodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * How one of your rooms is laid out and lit: grouping and sort keys, theme, overlay and the arrival camera. Cosmetics and the shop layout have their own writers.
   */
  async updateSpatialSceneSettingRaw(requestParameters: UpdateSpatialSceneSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialSceneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialSceneSetting.');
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
      path: `/v1/spatial/scenes/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSpatialSceneSettingRequestToJSON(requestParameters.updateSpatialSceneSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialSceneResponseFromJSON(jsonValue));
  }

  /**
   * How one of your rooms is laid out and lit: grouping and sort keys, theme, overlay and the arrival camera. Cosmetics and the shop layout have their own writers.
   */
  async updateSpatialSceneSetting(requestParameters: UpdateSpatialSceneSettingOperationRequest, initOverrides?: RequestInit): Promise<SpatialSceneResponse> {
    const response = await this.updateSpatialSceneSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your shop room\'s sections and displays (validated server-side; the response is the stored layout).
   */
  async updateSpatialSceneShopLayoutRaw(requestParameters: UpdateSpatialSceneShopLayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialSceneShopLayoutResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialSceneShopLayout.');
    }

    if (requestParameters.updateSpatialSceneShopLayoutRequest === null || requestParameters.updateSpatialSceneShopLayoutRequest === undefined) {
      throw new runtime.RequiredError('updateSpatialSceneShopLayoutRequest','Required parameter requestParameters.updateSpatialSceneShopLayoutRequest was null or undefined when calling updateSpatialSceneShopLayout.');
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
      path: `/v1/spatial/scenes/{id}/shop/layout`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSpatialSceneShopLayoutRequestToJSON(requestParameters.updateSpatialSceneShopLayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialSceneShopLayoutResponseFromJSON(jsonValue));
  }

  /**
   * Save your shop room\'s sections and displays (validated server-side; the response is the stored layout).
   */
  async updateSpatialSceneShopLayout(requestParameters: UpdateSpatialSceneShopLayoutOperationRequest, initOverrides?: RequestInit): Promise<UpdateSpatialSceneShopLayoutResponse> {
    const response = await this.updateSpatialSceneShopLayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Choose up to three of your live Crossly listings for the street window of your shop, in slot order. Picks that sell drop out and the newest fill in; an empty list goes back to newest first.
   */
  async updateSpatialSceneWindowRaw(requestParameters: UpdateSpatialSceneWindowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialSceneWindowResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialSceneWindow.');
    }

    if (requestParameters.updateBrandDropListingRequest === null || requestParameters.updateBrandDropListingRequest === undefined) {
      throw new runtime.RequiredError('updateBrandDropListingRequest','Required parameter requestParameters.updateBrandDropListingRequest was null or undefined when calling updateSpatialSceneWindow.');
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
      path: `/v1/spatial/scenes/{id}/window`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandDropListingRequestToJSON(requestParameters.updateBrandDropListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialSceneWindowResponseFromJSON(jsonValue));
  }

  /**
   * Choose up to three of your live Crossly listings for the street window of your shop, in slot order. Picks that sell drop out and the newest fill in; an empty list goes back to newest first.
   */
  async updateSpatialSceneWindow(requestParameters: UpdateSpatialSceneWindowRequest, initOverrides?: RequestInit): Promise<UpdateSpatialSceneWindowResponse> {
    const response = await this.updateSpatialSceneWindowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dress a street you own with decor you hold (validated against your inventory).
   */
  async updateSpatialStreetDecorRaw(requestParameters: UpdateSpatialStreetDecorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetDecorResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling updateSpatialStreetDecor.');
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
      path: `/v1/spatial/streets/{slug}/decor`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetDecorResponseFromJSON(jsonValue));
  }

  /**
   * Dress a street you own with decor you hold (validated against your inventory).
   */
  async updateSpatialStreetDecor(requestParameters: UpdateSpatialStreetDecorRequest, initOverrides?: RequestInit): Promise<GetSpatialStreetDecorResponse> {
    const response = await this.updateSpatialStreetDecorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who may open a shop on a street you own (open, apply or invite).
   */
  async updateSpatialStreetOwnedRaw(requestParameters: UpdateSpatialStreetOwnedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSpatialStreetOwned.');
    }

    if (requestParameters.updateSpatialStreetOwnedRequest === null || requestParameters.updateSpatialStreetOwnedRequest === undefined) {
      throw new runtime.RequiredError('updateSpatialStreetOwnedRequest','Required parameter requestParameters.updateSpatialStreetOwnedRequest was null or undefined when calling updateSpatialStreetOwned.');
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
      path: `/v1/spatial/streets/owned/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSpatialStreetOwnedRequestToJSON(requestParameters.updateSpatialStreetOwnedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetResponseFromJSON(jsonValue));
  }

  /**
   * Who may open a shop on a street you own (open, apply or invite).
   */
  async updateSpatialStreetOwned(requestParameters: UpdateSpatialStreetOwnedOperationRequest, initOverrides?: RequestInit): Promise<SpatialStreetResponse> {
    const response = await this.updateSpatialStreetOwnedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or replace your AI attendant (BYOK: switching it on needs your AI key).
   */
  async updateWorldAttendantRaw(requestParameters: UpdateWorldAttendantOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldAttendantResponse>> {
    if (requestParameters.updateWorldAttendantRequest === null || requestParameters.updateWorldAttendantRequest === undefined) {
      throw new runtime.RequiredError('updateWorldAttendantRequest','Required parameter requestParameters.updateWorldAttendantRequest was null or undefined when calling updateWorldAttendant.');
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
      path: `/v1/world/attendant`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldAttendantRequestToJSON(requestParameters.updateWorldAttendantRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldAttendantResponseFromJSON(jsonValue));
  }

  /**
   * Create or replace your AI attendant (BYOK: switching it on needs your AI key).
   */
  async updateWorldAttendant(requestParameters: UpdateWorldAttendantOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldAttendantResponse> {
    const response = await this.updateWorldAttendantRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Choose named or anonymous. Rooms you are already in keep the old answer until you rejoin.
   */
  async updateWorldAvatarIdentityRaw(requestParameters: UpdateWorldAvatarIdentityOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldAvatarIdentityResponse>> {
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
      path: `/v1/world/avatar/identity`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldAvatarIdentityRequestToJSON(requestParameters.updateWorldAvatarIdentityRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldAvatarIdentityResponseFromJSON(jsonValue));
  }

  /**
   * Choose named or anonymous. Rooms you are already in keep the old answer until you rejoin.
   */
  async updateWorldAvatarIdentity(requestParameters: UpdateWorldAvatarIdentityOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateWorldAvatarIdentityResponse> {
    const response = await this.updateWorldAvatarIdentityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your world look to the account, so every device starts from it. look: null stays anonymous. appearance.outfit = { top, outer, bottom, shoes, hat } picks the basic outfit (GET /v1/world/avatar/basics).
   */
  async updateWorldAvatarLookRaw(requestParameters: UpdateWorldAvatarLookOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldAvatarLookResponse>> {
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
      path: `/v1/world/avatar/look`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldAvatarLookRequestToJSON(requestParameters.updateWorldAvatarLookRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldAvatarLookResponseFromJSON(jsonValue));
  }

  /**
   * Save your world look to the account, so every device starts from it. look: null stays anonymous. appearance.outfit = { top, outer, bottom, shoes, hat } picks the basic outfit (GET /v1/world/avatar/basics).
   */
  async updateWorldAvatarLook(requestParameters: UpdateWorldAvatarLookOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateWorldAvatarLookResponse> {
    const response = await this.updateWorldAvatarLookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wear an NFT you hold on your nameplate (null to take it off). Checked again each time you join a room.
   */
  async updateWorldAvatarNftBadgeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAvatarNftBadgeResponse>> {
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
      path: `/v1/world/avatar/nft-badge`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAvatarNftBadgeResponseFromJSON(jsonValue));
  }

  /**
   * Wear an NFT you hold on your nameplate (null to take it off). Checked again each time you join a room.
   */
  async updateWorldAvatarNftBadge(initOverrides?: RequestInit): Promise<GetWorldAvatarNftBadgeResponse> {
    const response = await this.updateWorldAvatarNftBadgeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Wear a held token on an avatar slot (refId from GET /v1/world/capabilities), or pass refId null to take it off. Its collection must declare a wear capability for that slot.
   */
  async updateWorldCapabilityWearRaw(requestParameters: UpdateWorldCapabilityWearOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCapabilityWearResponse>> {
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
      path: `/v1/world/capabilities/wear`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldCapabilityWearRequestToJSON(requestParameters.updateWorldCapabilityWearRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCapabilityWearResponseFromJSON(jsonValue));
  }

  /**
   * Wear a held token on an avatar slot (refId from GET /v1/world/capabilities), or pass refId null to take it off. Its collection must declare a wear capability for that slot.
   */
  async updateWorldCapabilityWear(requestParameters: UpdateWorldCapabilityWearOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldCapabilityWearResponse> {
    const response = await this.updateWorldCapabilityWearRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Declare what the tokens of a collection can do (the whole declaration, spec crossly.nft-capabilities/1). As its creator (launched on Crossly or claimed) any kind; as a holder, cosmetic kinds only. Replaces your previous declaration; pending if it names an uploaded asset or an always-reviewed kind.
   */
  async updateWorldCollectionCapabilityRaw(requestParameters: UpdateWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldCollectionCapabilityResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling updateWorldCollectionCapability.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling updateWorldCollectionCapability.');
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
      path: `/v1/world/collections/{chain}/{contract}/capabilities`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldCollectionCapabilityResponseFromJSON(jsonValue));
  }

  /**
   * Declare what the tokens of a collection can do (the whole declaration, spec crossly.nft-capabilities/1). As its creator (launched on Crossly or claimed) any kind; as a holder, cosmetic kinds only. Replaces your previous declaration; pending if it names an uploaded asset or an always-reviewed kind.
   */
  async updateWorldCollectionCapability(requestParameters: UpdateWorldCollectionCapabilityRequest, initOverrides?: RequestInit): Promise<GetWorldCollectionCapabilityResponse> {
    const response = await this.updateWorldCollectionCapabilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your world controls settings to the account (any subset of prefs; out-of-range values take the default) and/or mark the controls tutorial seen.
   */
  async updateWorldControlRaw(requestParameters: UpdateWorldControlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldControlResponse>> {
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
      path: `/v1/world/controls`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldControlRequestToJSON(requestParameters.updateWorldControlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldControlResponseFromJSON(jsonValue));
  }

  /**
   * Save your world controls settings to the account (any subset of prefs; out-of-range values take the default) and/or mark the controls tutorial seen.
   */
  async updateWorldControl(requestParameters: UpdateWorldControlOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldControlResponse> {
    const response = await this.updateWorldControlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the hall design: { doc, expectedVersion }. Refused on overlaps, narrow aisles, too many booths or a booth with a seller removed.
   */
  async updateWorldConventionHallRaw(requestParameters: UpdateWorldConventionHallOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldConventionHallResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldConventionHall.');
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
      path: `/v1/world/conventions/{id}/hall`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldConventionHallRequestToJSON(requestParameters.updateWorldConventionHallRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldConventionHallResponseFromJSON(jsonValue));
  }

  /**
   * Save the hall design: { doc, expectedVersion }. Refused on overlaps, narrow aisles, too many booths or a booth with a seller removed.
   */
  async updateWorldConventionHall(requestParameters: UpdateWorldConventionHallOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldConventionHallResponse> {
    const response = await this.updateWorldConventionHallRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pick what your booth shows: { listingIds } — any of your live listings, up to the tier’s capacity.
   */
  async updateWorldConventionMyBoothRaw(requestParameters: UpdateWorldConventionMyBoothRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldConventionMyBoothResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldConventionMyBooth.');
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
      path: `/v1/world/conventions/{id}/my-booth`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandDropListingRequestToJSON(requestParameters.updateBrandDropListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldConventionMyBoothResponseFromJSON(jsonValue));
  }

  /**
   * Pick what your booth shows: { listingIds } — any of your live listings, up to the tier’s capacity.
   */
  async updateWorldConventionMyBooth(requestParameters: UpdateWorldConventionMyBoothRequest, initOverrides?: RequestInit): Promise<UpdateWorldConventionMyBoothResponse> {
    const response = await this.updateWorldConventionMyBoothRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open, start, end or cancel a convention you host.
   */
  async updateWorldConventionStatusRaw(requestParameters: UpdateWorldConventionStatusOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldConventionStatusResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldConventionStatus.');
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
      path: `/v1/world/conventions/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldConventionStatusRequestToJSON(requestParameters.updateWorldConventionStatusRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldConventionStatusResponseFromJSON(jsonValue));
  }

  /**
   * Open, start, end or cancel a convention you host.
   */
  async updateWorldConventionStatus(requestParameters: UpdateWorldConventionStatusOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldConventionStatusResponse> {
    const response = await this.updateWorldConventionStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Opt one of your COSM designs in or out of the free chain unlock it earns when popular (on by default). Answers its popularity.
   */
  async updateWorldCosmDesignChainAutoUnlockRaw(requestParameters: UpdateWorldCosmDesignChainAutoUnlockRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerChainAutoUnlockResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldCosmDesignChainAutoUnlock.');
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
      path: `/v1/world/cosm/designs/{id}/chain-auto-unlock`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerChainAutoUnlockResponseFromJSON(jsonValue));
  }

  /**
   * Opt one of your COSM designs in or out of the free chain unlock it earns when popular (on by default). Answers its popularity.
   */
  async updateWorldCosmDesignChainAutoUnlock(requestParameters: UpdateWorldCosmDesignChainAutoUnlockRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerChainAutoUnlockResponse> {
    const response = await this.updateWorldCosmDesignChainAutoUnlockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Arrange your emote wheel: up to 8 slots, each an emote id, a moment slot or null. Returns the saved wheel (locked or unknown ids are dropped).
   */
  async updateWorldEmoteWheelRaw(requestParameters: UpdateWorldEmoteWheelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldEmoteWheelResponse>> {
    if (requestParameters.updateWorldEmoteWheelRequest === null || requestParameters.updateWorldEmoteWheelRequest === undefined) {
      throw new runtime.RequiredError('updateWorldEmoteWheelRequest','Required parameter requestParameters.updateWorldEmoteWheelRequest was null or undefined when calling updateWorldEmoteWheel.');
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
      path: `/v1/world/emotes/wheel`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldEmoteWheelRequestToJSON(requestParameters.updateWorldEmoteWheelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldEmoteWheelResponseFromJSON(jsonValue));
  }

  /**
   * Arrange your emote wheel: up to 8 slots, each an emote id, a moment slot or null. Returns the saved wheel (locked or unknown ids are dropped).
   */
  async updateWorldEmoteWheel(requestParameters: UpdateWorldEmoteWheelOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldEmoteWheelResponse> {
    const response = await this.updateWorldEmoteWheelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether people in a room can see what your outfit is worth.
   */
  async updateWorldFitValueShareRaw(requestParameters: UpdateWorldFitValueShareOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldFitValueShareResponse>> {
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
      path: `/v1/world/fit-value/share`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldFitValueShareRequestToJSON(requestParameters.updateWorldFitValueShareRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldFitValueShareResponseFromJSON(jsonValue));
  }

  /**
   * Whether people in a room can see what your outfit is worth.
   */
  async updateWorldFitValueShare(requestParameters: UpdateWorldFitValueShareOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateWorldFitValueShareResponse> {
    const response = await this.updateWorldFitValueShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your home: privacy (open, friends, private), theme, and wall, floor and mood decor you hold.
   */
  async updateWorldHomeRaw(requestParameters: UpdateWorldHomeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldHomeResponse>> {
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
      path: `/v1/world/home`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldHomeRequestToJSON(requestParameters.updateWorldHomeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldHomeResponseFromJSON(jsonValue));
  }

  /**
   * Your home: privacy (open, friends, private), theme, and wall, floor and mood decor you hold.
   */
  async updateWorldHome(requestParameters: UpdateWorldHomeOperationRequest = {}, initOverrides?: RequestInit): Promise<WorldHomeResponse> {
    const response = await this.updateWorldHomeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the co-builders of your home: { userIds } -- friends (mutual follows) only, at most 4, replacing the list ([] clears it). They may rearrange your home in the world with your things and add free furniture, never your bought pieces. New co-builders get a world notice.
   */
  async updateWorldHomeBuilderRaw(requestParameters: UpdateWorldHomeBuilderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldHomeBuilderResponse>> {
    if (requestParameters.updateWorldHomeBuilderRequest === null || requestParameters.updateWorldHomeBuilderRequest === undefined) {
      throw new runtime.RequiredError('updateWorldHomeBuilderRequest','Required parameter requestParameters.updateWorldHomeBuilderRequest was null or undefined when calling updateWorldHomeBuilder.');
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
      path: `/v1/world/home/builders`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldHomeBuilderRequestToJSON(requestParameters.updateWorldHomeBuilderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldHomeBuilderResponseFromJSON(jsonValue));
  }

  /**
   * Set the co-builders of your home: { userIds } -- friends (mutual follows) only, at most 4, replacing the list ([] clears it). They may rearrange your home in the world with your things and add free furniture, never your bought pieces. New co-builders get a world notice.
   */
  async updateWorldHomeBuilder(requestParameters: UpdateWorldHomeBuilderOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldHomeBuilderResponse> {
    const response = await this.updateWorldHomeBuilderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Arrange your home: the full layout (up to 200 pieces you own), validated server-side.
   */
  async updateWorldHomeLayoutRaw(requestParameters: UpdateWorldHomeLayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldHomeResponse>> {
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
      path: `/v1/world/home/layout`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldHomeLayoutRequestToJSON(requestParameters.updateWorldHomeLayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldHomeResponseFromJSON(jsonValue));
  }

  /**
   * Arrange your home: the full layout (up to 200 pieces you own), validated server-side.
   */
  async updateWorldHomeLayout(requestParameters: UpdateWorldHomeLayoutOperationRequest = {}, initOverrides?: RequestInit): Promise<WorldHomeResponse> {
    const response = await this.updateWorldHomeLayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rearrange a home you co-build (never adding the owner bought pieces).
   */
  async updateWorldHomeLayoutBySlugRaw(requestParameters: UpdateWorldHomeLayoutBySlugRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldHomeResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling updateWorldHomeLayoutBySlug.');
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
      path: `/v1/world/homes/{slug}/layout`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldHomeLayoutRequestToJSON(requestParameters.updateWorldHomeLayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldHomeResponseFromJSON(jsonValue));
  }

  /**
   * Rearrange a home you co-build (never adding the owner bought pieces).
   */
  async updateWorldHomeLayoutBySlug(requestParameters: UpdateWorldHomeLayoutBySlugRequest, initOverrides?: RequestInit): Promise<WorldHomeResponse> {
    const response = await this.updateWorldHomeLayoutBySlugRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the draft MML source (up to 64 KB); the response carries its static check.
   */
  async updateWorldInteractiveDesignDraftRaw(requestParameters: UpdateWorldInteractiveDesignDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldInteractiveDesignDraftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldInteractiveDesignDraft.');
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
      path: `/v1/world/interactive/designs/{id}/draft`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldInteractiveDesignDraftRequestToJSON(requestParameters.updateWorldInteractiveDesignDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldInteractiveDesignDraftResponseFromJSON(jsonValue));
  }

  /**
   * Save the draft MML source (up to 64 KB); the response carries its static check.
   */
  async updateWorldInteractiveDesignDraft(requestParameters: UpdateWorldInteractiveDesignDraftOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldInteractiveDesignDraftResponse> {
    const response = await this.updateWorldInteractiveDesignDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reserve one of your listings for holders of a collection you declared a holders_only perk for (or release it). Checkout refuses anybody else.
   */
  async updateWorldListingHoldersOnlyRaw(requestParameters: UpdateWorldListingHoldersOnlyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldListingHoldersOnlyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldListingHoldersOnly.');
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
      path: `/v1/world/listings/{id}/holders-only`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldListingHoldersOnlyResponseFromJSON(jsonValue));
  }

  /**
   * Reserve one of your listings for holders of a collection you declared a holders_only perk for (or release it). Checkout refuses anybody else.
   */
  async updateWorldListingHoldersOnly(requestParameters: UpdateWorldListingHoldersOnlyRequest, initOverrides?: RequestInit): Promise<UpdateWorldListingHoldersOnlyResponse> {
    const response = await this.updateWorldListingHoldersOnlyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a saved look: { name (1-32 chars) }. 404 when it is not yours.
   */
  async updateWorldOutfitRaw(requestParameters: UpdateWorldOutfitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldOutfitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldOutfit.');
    }

    if (requestParameters.updateWorldOutfitRequest === null || requestParameters.updateWorldOutfitRequest === undefined) {
      throw new runtime.RequiredError('updateWorldOutfitRequest','Required parameter requestParameters.updateWorldOutfitRequest was null or undefined when calling updateWorldOutfit.');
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
      path: `/v1/world/outfits/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldOutfitRequestToJSON(requestParameters.updateWorldOutfitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldOutfitResponseFromJSON(jsonValue));
  }

  /**
   * Rename a saved look: { name (1-32 chars) }. 404 when it is not yours.
   */
  async updateWorldOutfit(requestParameters: UpdateWorldOutfitOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldOutfitResponse> {
    const response = await this.updateWorldOutfitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Walk one of your pets with you in the world, or none (kind: null).
   */
  async updateWorldPetActiveRaw(requestParameters: UpdateWorldPetActiveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldPetActiveResponse>> {
    if (requestParameters.updateWorldPetActiveRequest === null || requestParameters.updateWorldPetActiveRequest === undefined) {
      throw new runtime.RequiredError('updateWorldPetActiveRequest','Required parameter requestParameters.updateWorldPetActiveRequest was null or undefined when calling updateWorldPetActive.');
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
      path: `/v1/world/pets/active`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldPetActiveRequestToJSON(requestParameters.updateWorldPetActiveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldPetActiveResponseFromJSON(jsonValue));
  }

  /**
   * Walk one of your pets with you in the world, or none (kind: null).
   */
  async updateWorldPetActive(requestParameters: UpdateWorldPetActiveOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldPetActiveResponse> {
    const response = await this.updateWorldPetActiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Store a plot\'s photo: an image of its frontage you uploaded through POST .../photo/upload-url, a render (buildKey must be the plot\'s current one) or an in-world capture.
   */
  async updateWorldPropertyPlotPhotoRaw(requestParameters: UpdateWorldPropertyPlotPhotoOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldPropertyPlotPhotoResponse>> {
    if (requestParameters.plotId === null || requestParameters.plotId === undefined) {
      throw new runtime.RequiredError('plotId','Required parameter requestParameters.plotId was null or undefined when calling updateWorldPropertyPlotPhoto.');
    }

    if (requestParameters.updateWorldPropertyPlotPhotoRequest === null || requestParameters.updateWorldPropertyPlotPhotoRequest === undefined) {
      throw new runtime.RequiredError('updateWorldPropertyPlotPhotoRequest','Required parameter requestParameters.updateWorldPropertyPlotPhotoRequest was null or undefined when calling updateWorldPropertyPlotPhoto.');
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
      path: `/v1/world/property/plots/{plotId}/photo`.replace(`{${"plotId"}}`, encodeURIComponent(String(requestParameters.plotId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldPropertyPlotPhotoRequestToJSON(requestParameters.updateWorldPropertyPlotPhotoRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldPropertyPlotPhotoResponseFromJSON(jsonValue));
  }

  /**
   * Store a plot\'s photo: an image of its frontage you uploaded through POST .../photo/upload-url, a render (buildKey must be the plot\'s current one) or an in-world capture.
   */
  async updateWorldPropertyPlotPhoto(requestParameters: UpdateWorldPropertyPlotPhotoOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldPropertyPlotPhotoResponse> {
    const response = await this.updateWorldPropertyPlotPhotoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn weekly autopay on or off (card leases).
   */
  async updateWorldPropertyRentingRaw(requestParameters: UpdateWorldPropertyRentingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldPropertyRentingResponse>> {
    if (requestParameters.leaseId === null || requestParameters.leaseId === undefined) {
      throw new runtime.RequiredError('leaseId','Required parameter requestParameters.leaseId was null or undefined when calling updateWorldPropertyRenting.');
    }

    if (requestParameters.updateWorldPropertyRentingRequest === null || requestParameters.updateWorldPropertyRentingRequest === undefined) {
      throw new runtime.RequiredError('updateWorldPropertyRentingRequest','Required parameter requestParameters.updateWorldPropertyRentingRequest was null or undefined when calling updateWorldPropertyRenting.');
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
      path: `/v1/world/property/renting/{leaseId}`.replace(`{${"leaseId"}}`, encodeURIComponent(String(requestParameters.leaseId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldPropertyRentingRequestToJSON(requestParameters.updateWorldPropertyRentingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldPropertyRentingResponseFromJSON(jsonValue));
  }

  /**
   * Turn weekly autopay on or off (card leases).
   */
  async updateWorldPropertyRenting(requestParameters: UpdateWorldPropertyRentingOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldPropertyRentingResponse> {
    const response = await this.updateWorldPropertyRentingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wear a pin you EARNED from a quest on your nameplate, or { pin: null } to wear none. 403 for a pin you have not earned. Shows from the next room you walk into.
   */
  async updateWorldQuestPinRaw(requestParameters: UpdateWorldQuestPinOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldQuestPinResponse>> {
    if (requestParameters.updateWorldQuestPinRequest === null || requestParameters.updateWorldQuestPinRequest === undefined) {
      throw new runtime.RequiredError('updateWorldQuestPinRequest','Required parameter requestParameters.updateWorldQuestPinRequest was null or undefined when calling updateWorldQuestPin.');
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
      path: `/v1/world/quests/pin`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldQuestPinRequestToJSON(requestParameters.updateWorldQuestPinRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldQuestPinResponseFromJSON(jsonValue));
  }

  /**
   * Wear a pin you EARNED from a quest on your nameplate, or { pin: null } to wear none. 403 for a pin you have not earned. Shows from the next room you walk into.
   */
  async updateWorldQuestPin(requestParameters: UpdateWorldQuestPinOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldQuestPinResponse> {
    const response = await this.updateWorldQuestPinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make your room holders-only (its collection rooms follow). Send null to open it again. Returns `{ gate }`.
   */
  async updateWorldRoomHolderGateRaw(requestParameters: UpdateWorldRoomHolderGateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldRoomHolderGateResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldRoomHolderGate.');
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
      path: `/v1/world/rooms/{id}/holder-gate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldRoomHolderGateResponseFromJSON(jsonValue));
  }

  /**
   * Make your room holders-only (its collection rooms follow). Send null to open it again. Returns `{ gate }`.
   */
  async updateWorldRoomHolderGate(requestParameters: UpdateWorldRoomHolderGateRequest, initOverrides?: RequestInit): Promise<UpdateWorldRoomHolderGateResponse> {
    const response = await this.updateWorldRoomHolderGateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As host, change a Space name, about or membership.
   */
  async updateWorldSpaceRaw(requestParameters: UpdateWorldSpaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldSpaceResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling updateWorldSpace.');
    }

    if (requestParameters.updateWorldSpaceRequest === null || requestParameters.updateWorldSpaceRequest === undefined) {
      throw new runtime.RequiredError('updateWorldSpaceRequest','Required parameter requestParameters.updateWorldSpaceRequest was null or undefined when calling updateWorldSpace.');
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
      path: `/v1/world/spaces/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldSpaceRequestToJSON(requestParameters.updateWorldSpaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldSpaceResponseFromJSON(jsonValue));
  }

  /**
   * As host, change a Space name, about or membership.
   */
  async updateWorldSpace(requestParameters: UpdateWorldSpaceOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldSpaceResponse> {
    const response = await this.updateWorldSpaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make your Space holders-only: only holders of an NFT collection join it (others can look in). Send null to open it again. Returns `{ gate }`.
   */
  async updateWorldSpaceHolderGateRaw(requestParameters: UpdateWorldSpaceHolderGateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldRoomHolderGateResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling updateWorldSpaceHolderGate.');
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
      path: `/v1/world/spaces/{slug}/holder-gate`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldRoomHolderGateResponseFromJSON(jsonValue));
  }

  /**
   * Make your Space holders-only: only holders of an NFT collection join it (others can look in). Send null to open it again. Returns `{ gate }`.
   */
  async updateWorldSpaceHolderGate(requestParameters: UpdateWorldSpaceHolderGateRequest, initOverrides?: RequestInit): Promise<UpdateWorldRoomHolderGateResponse> {
    const response = await this.updateWorldSpaceHolderGateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a posting; its future unstaffed shifts are re-made.
   */
  async updateWorldStaffPostingRaw(requestParameters: UpdateWorldStaffPostingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldStaffPostingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldStaffPosting.');
    }

    if (requestParameters.createWorldStaffPostingRequest === null || requestParameters.createWorldStaffPostingRequest === undefined) {
      throw new runtime.RequiredError('createWorldStaffPostingRequest','Required parameter requestParameters.createWorldStaffPostingRequest was null or undefined when calling updateWorldStaffPosting.');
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
      path: `/v1/world/staff/postings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldStaffPostingRequestToJSON(requestParameters.createWorldStaffPostingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldStaffPostingResponseFromJSON(jsonValue));
  }

  /**
   * Replace a posting; its future unstaffed shifts are re-made.
   */
  async updateWorldStaffPosting(requestParameters: UpdateWorldStaffPostingRequest, initOverrides?: RequestInit): Promise<WorldStaffPostingResponse> {
    const response = await this.updateWorldStaffPostingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dress the booth of a stall you booked (decor you hold).
   */
  async updateWorldStallBookingBoothRaw(requestParameters: UpdateWorldStallBookingBoothRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldStallBookingBoothResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldStallBookingBooth.');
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
      path: `/v1/world/stalls/bookings/{id}/booth`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldStallBookingBoothResponseFromJSON(jsonValue));
  }

  /**
   * Dress the booth of a stall you booked (decor you hold).
   */
  async updateWorldStallBookingBooth(requestParameters: UpdateWorldStallBookingBoothRequest, initOverrides?: RequestInit): Promise<UpdateWorldStallBookingBoothResponse> {
    const response = await this.updateWorldStallBookingBoothRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set your store\'s street theme.
   */
  async updateWorldStreetOwnedThemeRaw(requestParameters: UpdateWorldStreetOwnedThemeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldStreetOwnedThemeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWorldStreetOwnedTheme.');
    }

    if (requestParameters.updateWorldStreetOwnedThemeRequest === null || requestParameters.updateWorldStreetOwnedThemeRequest === undefined) {
      throw new runtime.RequiredError('updateWorldStreetOwnedThemeRequest','Required parameter requestParameters.updateWorldStreetOwnedThemeRequest was null or undefined when calling updateWorldStreetOwnedTheme.');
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
      path: `/v1/world/streets/owned/{id}/theme`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldStreetOwnedThemeRequestToJSON(requestParameters.updateWorldStreetOwnedThemeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldStreetOwnedThemeResponseFromJSON(jsonValue));
  }

  /**
   * Set your store\'s street theme.
   */
  async updateWorldStreetOwnedTheme(requestParameters: UpdateWorldStreetOwnedThemeOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldStreetOwnedThemeResponse> {
    const response = await this.updateWorldStreetOwnedThemeRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListShowroomItemSearchListedEnum {
  Any = 'any',
  Unlisted = 'unlisted',
  Listed = 'listed'
}
export enum ListWorldCosmCosmeticsTierEnum {
  Premium = 'premium',
  Earned = 'earned',
  StakeExclusive = 'stake_exclusive'
}
export enum ListWorldDecorCatalogueSurfaceEnum {
  Avatar = 'avatar',
  Home = 'home',
  Shop = 'shop',
  Stall = 'stall',
  Street = 'street'
}
export enum ListWorldInteractiveDesignsArchivedEnum {
  Exclude = 'exclude',
  Include = 'include',
  Only = 'only'
}
export enum ListWorldJobBoardRoleEnum {
  Host = 'host',
  Stock = 'stock',
  Floor = 'floor',
  Appraiser = 'appraiser',
  Greeter = 'greeter',
  Cashier = 'cashier',
  Stylist = 'stylist',
  Security = 'security'
}
export enum ListWorldJobBoardRailEnum {
  Cash = 'cash',
  Cbx = 'cbx',
  Bucks = 'bucks'
}
export enum ListWorldJobBoardBasisEnum {
  Shift = 'shift',
  Hour = 'hour',
  Commission = 'commission'
}
export enum ListWorldJobBoardPlaceEnum {
  Showroom = 'showroom',
  Convention = 'convention',
  Stall = 'stall'
}
export enum ListWorldJobBoardSortEnum {
  Pay = 'pay',
  Soonest = 'soonest',
  Employer = 'employer'
}
export enum ListWorldMarketKindEnum {
  Plot = 'plot',
  Street = 'street'
}
export enum ListWorldMarketModeEnum {
  Sale = 'sale',
  Rent = 'rent'
}
export enum ListWorldMarketSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}
export enum ListWorldMarketTrafficEnum {
  Busy = 'busy',
  Steady = 'steady',
  Quiet = 'quiet'
}
export enum ListWorldMarketSortEnum {
  Newest = 'newest',
  PriceAsc = 'price_asc',
  PriceDesc = 'price_desc',
  TrafficDesc = 'traffic_desc'
}
export enum ListWorldPromotedKindEnum {
  Showroom = 'showroom',
  Convention = 'convention'
}
export enum ListWorldSpacesVenueEnum {
  Stage = 'stage',
  Gallery = 'gallery',
  CardClub = 'card_club',
  SneakerMeet = 'sneaker_meet',
  VintageMarket = 'vintage_market',
  Clubhouse = 'clubhouse'
}
