SKILNOVA V376 ZIP CONTENTS — COMPLETE COMBINED DUMP
Archive entries: 731 (including directories); files: 705
Text files are reproduced as decoded UTF-8 content. Binary files are represented as BASE64 so their bytes can be reconstructed.

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v341-FULL-TEST-LOG.txt
FILE SIZE: 96560 bytes
CONTENT ENCODING: UTF-8
PASS: email normalized
PASS: email rejects malformed input
PASS: email rejects oversized input
PASS: password accepts adequate value
PASS: password rejects short value
PASS: password rejects letters only
PASS: password rejects non-string
PASS: name whitespace normalized
PASS: name rejects too short
PASS: name rejects non-string
PASS: WhatsApp E.164 accepted
PASS: WhatsApp rejects missing country prefix
PASS: WhatsApp rejects too long
PASS: client role field rejected
PASS: client member id rejected
PASS: ordinary registration fields accepted
RESULT: 16 passed, 0 failed
PASS: register creates member with hashed password and normalized email
PASS: registration accepts a normalized six-character referral code
PASS: registration treats an empty optional referral field as no referral
PASS: registration rejects malformed referral codes
PASS: unverified account can sign in and is marked unverified
PASS: verified account sign in is marked verified
PASS: session version check detects password-reset revocation
PASS: wrong password fails with generic message and records attempt
PASS: unknown email fails without disclosing account existence
PASS: registration rejects client-supplied admin role
PASS: registration rejects duplicate email through repository
PASS: successful logins do not consume the failed-attempt limit
PASS: rate limiter blocks after ten recent attempts
RESULT: 13 passed, 0 failed
PASS: browser full_name maps to service name
PASS: browser whatsapp_e164 maps to service whatsapp
PASS: original input remains subject to privileged-field policy
3 registration contract checks; 3 passed, 0 failed.
PASS: creates a CSRF token
PASS: accepts matching CSRF token
PASS: rejects missing and incorrect CSRF token
PASS: establishes only an active trusted member
PASS: rejects malformed email when establishing a session
PASS: rejects malformed email in a stored session
PASS: rejects malformed stored profile field types
PASS: rejects a session without an account auth version
PASS: rejects a non-active account session
PASS: rejects a malformed stored member identity
PASS: rejects a session missing its auth version
PASS: expires an idle authenticated session
PASS: rejects a future activity timestamp instead of extending the session
PASS: rejects activity timestamps earlier than session creation
RESULT: 14 passed, 0 failed
PASS: future creation timestamp rejected
PASS: future activity timestamp rejected
PASS: activity cannot predate session creation
PASS: email validated when establishing session
PASS: email length bounded
PASS: stored full name type validated
PASS: stored email verification type validated
PASS eligible account receives reset message
PASS reset URL uses HTTPS
PASS unknown account does not send email
PASS valid token updates password hash
PASS successful reset revokes all other outstanding reset links
PASS used token cannot be reused
PASS malformed token rejected
RESULT: 7 passed, 0 failed
PASS: reset revocation is in the password update transaction
PASS: all unused tokens for the member are revoked
PASS: token revocation is scoped to the authenticated reset member id
PASS: password reset increments account auth version
PASS: auth version update occurs in password reset transaction
PASS: session stores auth version
PASS: session refuses missing auth version instead of defaulting to zero
PASS: authentication refuses missing account auth version
PASS: auth service checks current database version
PASS: authenticated controller routes validate session version
PASS: database migration adds auth version
RESULT: 8 passed, 0 failed
PASS new member receives verification email
PASS verification link uses HTTPS
PASS verification token has 256-bit random hex representation
PASS valid token verifies member
PASS verification token cannot be reused
PASS malformed verification token rejected
PASS member can request a replacement verification email
PASS resend rate limit stops after three emails per hour
PASS verified member does not receive redundant verification email
RESULT: 9 passed, 0 failed
PASS: member profile service (12 assertions)
PASS: profile route starts session before member lookup (1 assertion)
PASS: profile requests have a generation counter
PASS: logout invalidates pending profile requests
PASS: profile load ignores stale responses
PASS: profile save is bound to the initiating member
PASS: profile save does not update the signed-out UI
PASS: profile controls are only re-enabled for the current session
PASS: profile async logout privacy (6 assertions)
PASS: directory pagination trusts the API has_more flag
PASS: directory pagination no longer guesses from a full page
PASS: next button is disabled when the API says there is no next page
PASS: member directory pagination (3 assertions)
PASS: public detail GET route is dispatched
PASS: profile ID is validated as positive integer
PASS: service exposes public-only lookup
PASS: repository filters active opted-in profiles
PASS: public projection excludes email and WhatsApp
PASS: browser client validates and requests numeric member ID
6 checks, 0 failures.
PASS - GD processing required before accepting photos
PASS - Only JPG PNG and WebP source MIME types accepted
PASS - Upload size capped at five megabytes
PASS - Image dimensions and pixel count bounded
PASS - Image is decoded and re-encoded as JPEG
PASS - Opaque random storage key returned
PASS - Private storage outside document root enforced
PASS - Temporary file cleanup and restrictive permissions
PASS - No filesystem path returned to browser
RESULT: 9/9 passed
PASS: upload requires authenticated current session
PASS: upload requires CSRF token
PASS: private storage service is used
PASS: photo keys are constrained
PASS: private profile photo access is hidden
PASS: database migration stores opaque key
PASS: directory and public profile expose controlled URL
PASS: client uploads multipart with CSRF
PASS: no filesystem path is returned
PASS: photo deletion requires a validated explicit action
PASS: photo deletion clears only the signed-in member key
PASS: photo deletion removes only a validated old key
PASS: client exposes CSRF-protected photo removal
RESULT: 13/13 passed
PASS: account endpoint requires an authenticated session
PASS: account endpoint returns safe member identity fields
PASS: email verification remains optional for login
PASS: unverified account receives a later-verification reminder
PASS: account endpoint includes own profile projection
RESULT: 5 checks, 0 failed
PASS: account overview GET route is registered.
PASS: legacy Firebase auth observer still owns session lifecycle
PASS: legacy Account form still binds its own submit handler
PASS: legacy Profile Edit still writes through Firebase helper
PASS: PHP bridge remains isolated from production page
PASS: PHP auth client exposes profile update method
PASS: PHP auth client exposes session restoration method
PASS: bridge has explicit cleanup for form listeners
PASS: bridge does not silently auto-import itself
PASS: premature Account cutover remains blocked until duplicate Firebase handlers and Profile Edit parity are resolved.
PASS: GET me is routed through AuthController and checks the live auth version.
PASS: root auth route maps to backend public endpoint
PASS: backend implementation paths are denied by root rewrite
PASS: direct public implementation URLs are denied while internal root routes remain available
PASS: backend directory denies direct web access
PASS: public endpoint directory explicitly allows endpoint access
PASS: auth endpoint exists
PASS: member order endpoint exists
PASS: admin order endpoint exists
PASS: admin product endpoint exists
PASS: reset page exists
PASS: verification page exists
PASS: support message endpoint exists
PASS: admin support endpoint exists
PASS: member support conversation endpoint exists
PASS: owner support permission endpoint exists
PASS: public course catalog endpoint exists
PASS: admin course catalog endpoint exists
PASS: member course list endpoint exists
PASS: owner course access endpoint exists
PASS: member single-course access check endpoint exists
PASS: owner course video management endpoint exists
PASS: owner video permission endpoint exists
PASS: creator license member and owner endpoints have root routes
PASS: creator license endpoints exist
PASS: creator video delivery endpoints exist
PASS: private course video delivery endpoint exists
PASS: private course video delivery has stable root route
PASS: all course endpoints have stable root routes
PASS: verification emails use public root route
PASS: password reset emails use public root route
PASS: verification email avoids blocked implementation path
PASS: password reset email avoids blocked implementation path
32 deployment routing checks; 0 failed.
PASS - Firebase App SDK remains explicitly tracked
PASS - Firebase Auth SDK remains explicitly tracked
PASS - Firebase Firestore SDK remains explicitly tracked
PASS - Firebase Functions SDK remains explicitly tracked
PASS - Firebase Storage SDK remains explicitly tracked
PASS - 43 callable endpoints are inventoried
PASS - callable inventory: bootstrapOwner
PASS - callable inventory: setAdminRole
PASS - callable inventory: listStaleAdminRoleChangeLocks
PASS - callable inventory: reconcileAdminRoleChangeLock
PASS - callable inventory: saveCatalogItem
PASS - callable inventory: listAdminCatalogItems
PASS - callable inventory: saveManagedContentItem
PASS - callable inventory: listManagedContentItems
PASS - callable inventory: setManagedContentVisibility
PASS - callable inventory: deleteManagedContentItem
PASS - callable inventory: createPendingOrder
PASS - callable inventory: cancelPendingOrder
PASS - callable inventory: getMyOrders
PASS - callable inventory: listAdminOrders
PASS - callable inventory: getCommissionPolicy
PASS - callable inventory: setCommissionPolicy
PASS - callable inventory: getMyReferralInfo
PASS - callable inventory: attachSignupReferral
PASS - callable inventory: getMyCourseAccess
PASS - callable inventory: getOwnerPremiumCommunitySettings
PASS - callable inventory: saveOwnerPremiumCommunitySettings
PASS - callable inventory: getMyPremiumCommunityAccess
PASS - callable inventory: searchPremiumAiTools
PASS - callable inventory: listMyAvailableVideos
PASS - callable inventory: getMyManagedVideoAccess
PASS - callable inventory: grantCreatorVideoLicense
PASS - callable inventory: revokeCreatorVideoLicense
PASS - callable inventory: getMyCreatorVideoLicense
PASS - callable inventory: getMyPremiumLiveClasses
PASS - callable inventory: getPublicLiveClassSchedule
PASS - callable inventory: getPublicVideos
PASS - callable inventory: registerForLiveClass
PASS - callable inventory: refreshMyPublicLearningProfile
PASS - callable inventory: listCourseEntitlementsForAdmin
PASS - callable inventory: updateCourseAccessExpiry
PASS - callable inventory: setDepartmentCustomerRelationshipRevocation
PASS - callable inventory: getOwnerNotifications
PASS - callable inventory: listSecurityAuditEvents
PASS - callable inventory: markOwnerNotificationHandled
PASS - callable inventory: submitSupportMessage
PASS - callable inventory: searchMembersForOwner
PASS - callable inventory: indexNextMembersForOwner
PASS - callable inventory: backfillPublicMemberDirectoryForOwner
PASS - migration is not falsely marked complete
PASS - PHP plus MySQL remains target
51 checks, 0 failures
PASS: source still contains callable declarations
PASS: crosswalk explicitly warns parity is unproven
PASS: order creation is not falsely marked complete
PASS: stock reservation safety is documented
PASS: referral ledger safety is documented
PASS: Firebase SDK removal remains gated by migration
PASS: live hosting tests are explicitly excluded
PASS: exactly 43 legacy callable names remain tracked
8 checks; 0 failed.
PASS: support endpoint exists
PASS: support message table is member-linked
PASS: support rate limit is stored per member
PASS: message length is bounded to 10–2000 characters
PASS: service normalizes whitespace
PASS: one-minute rate limit is enforced
PASS: daily five-message limit is enforced
PASS: member identity is read from active server-side account
PASS: database transaction rolls back on failure
PASS: endpoint requires signed-in session
PASS: endpoint verifies CSRF
PASS: endpoint bounds request body to 16KB
PASS: rate-limit row is locked during transaction
PASS: client posts to support endpoint
PASS: root route maps support endpoint to protected implementation
15 support-message checks; 0 failed.
PASS: server-side per-admin support permission required
PASS: support inbox uses bounded pagination
PASS: only approved support states accepted
PASS: status change locks message row
PASS: status event is written transactionally
PASS: internal note length bounded
PASS: endpoint requires session
PASS: endpoint enforces csrf for changes
PASS: endpoint returns no-store headers
PASS: root route is configured
PASS: event table has foreign keys and indexes
Admin support inbox static checks: 11/11 passed.
PASS: view permission is independent
PASS: reply permission is independent
PASS: reply access also requires view access
PASS: owner retains view access
PASS: owner retains reply access
PASS: inbox endpoint checks view permission
PASS: write endpoint checks reply permission
PASS: migration defaults permissions to denied
PASS: migration preserves existing admin access
Admin support permissions static checks: 9/9 passed.
PASS: admin replies require explicit reply permission
PASS: reply text is length validated
PASS: reply is stored with actor identity and role
PASS: admin endpoint has a distinct reply action
PASS: member endpoint requires an authenticated session
PASS: member endpoint scopes conversations to current member
PASS: member endpoint returns replies without actor member IDs
PASS: reply table references existing support message and actor
PASS: member support endpoint has stable root route
Support conversation reply checks: 9/9
PASS: member panel reads only member conversation API
PASS: member panel submits through support client
PASS: member panel offers an explicit refresh control
PASS: member panel renders message content as text
PASS: member panel avoids HTML injection sinks
PASS: admin panel obtains permission flag
PASS: admin panel offers an explicit inbox refresh control
PASS: admin inbox loads prior replies
PASS: admin reply controls are permission gated
PASS: admin message content rendered as text
PASS: admin panel avoids HTML injection sinks
PASS: admin GET response exposes reply capability
PASS: admin panel displays internal notes separately from member replies
PASS: admin panel saves internal notes independently of status changes
PASS: internal note action is separate from status action
PASS: admin service fetches internal notes only for admin inbox
PASS: member endpoint does not return internal admin notes
PASS: admin writes still require server-side permission
Support panels static checks: 18/18
PASS: owner-only permission listing
PASS: owner-only permission update
PASS: reply requires view permission
PASS: owner cannot edit own row
PASS: permission writes use transaction and row lock
PASS: endpoint requires CSRF for writes
PASS: endpoint validates boolean permission values
PASS: stable root route exists
PASS: owner panel uses textContent-safe DOM helper
PASS: owner panel supports independent permissions
Owner support permission checks: 10/10
PASS: member conversations are filtered by authenticated member id
PASS: member endpoint is read-only
PASS: member endpoint never queries admin event notes
PASS: member endpoint never selects admin actor member ids
PASS: member replies are loaded only for owned message ids
PASS: admin inbox checks view permission before returning messages
PASS: admin writes check reply permission before dispatching actions
PASS: admin note action requires CSRF token
PASS: owner permission listing is guarded by owner assertion
PASS: owner permission endpoint routes GET through owner-only service
PASS: permission grant rejects reply without view
PASS: permission updates lock target admin row
PASS: all private endpoints disable caching
Support privacy and permission boundary checks: 13/13
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/PdoMemberRepository.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/MemberProfileRepository.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/EmailVerificationRepository.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/Service/AuthService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/Service/MemberProfileService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/Service/EmailVerificationService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/Service/PasswordResetService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/PasswordResetRepository.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/MemberRepository.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Auth/AuthInputPolicy.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Security/SessionSecurity.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Profile/ProfilePhotoStorage.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Mail/VerificationMailer.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Mail/NativePasswordResetMailer.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Mail/NativeVerificationMailer.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Mail/PasswordResetMailer.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/CreatorVideoLicenseService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/CourseVideoDeliveryService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/AdminCourseVideoPermissionService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/PrivateMediaStorage.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/CourseAccessService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Courses/CreatorVideoDeliveryService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/OwnerReferralLookupService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/OrderCancellationService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/ProductOrderCreationService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/PaymentSubmissionService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/SupplierOrderCreationService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/MemberReferralSummaryService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/MemberOrderListService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Member/OwnerReferralManagementService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Support/SupportMessageService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Support/AdminSupportInboxService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/CourseCatalogManagementService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/OrderManagementService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/SupplierManagementService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/PublicCatalogService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/ProductMarketListingService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/PublicMarketListingService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/PublicCourseCatalogService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Admin/ProductCatalogService.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Http/JsonResponse.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../src/Http/AuthController.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../config/bootstrap.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../config/autoload.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-courses.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/owner-referral-lookup.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/profile-photo.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/support-message.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/catalog.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-support.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/courses.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-course-video-upload.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-suppliers.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-creator-video.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-course-access.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-creator-video-list.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-referrals.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-course-videos.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-market-listings.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-course-video-permissions.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-supplier-receipt.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/reset-password.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/auth.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-creator-video-licenses.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-course-videos.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-courses.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-orders.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-support.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-support-permissions.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-orders.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/market-catalog.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/verify-email.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-payment-submissions.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-creator-video-licenses.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-course-access-check.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-products.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/owner-referral-management.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/member-course-video.php
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skillnova_v335/src/php_backend/tests/../public/admin-payment-review.php
PASS verification page exists
PASS GET page validates token shape
PASS GET page does not directly consume token
PASS page requires explicit button click
PASS page posts token with CSRF
PASS service links to the actual verification page
PASS controller verifies through POST action
PASS page blocks framing and caching
RESULT: 8 passed, 0 failed
TAP version 13
# Subtest: login fetches CSRF first and sends credentials with same-origin cookies
ok 1 - login fetches CSRF first and sends credentials with same-origin cookies
  ---
  duration_ms: 1.48859
  type: 'test'
  ...
# Subtest: simultaneous first POST requests share one CSRF bootstrap
ok 2 - simultaneous first POST requests share one CSRF bootstrap
  ---
  duration_ms: 0.599548
  type: 'test'
  ...
# Subtest: registration maps the agreed PHP field names
ok 3 - registration maps the agreed PHP field names
  ---
  duration_ms: 0.254621
  type: 'test'
  ...
# Subtest: reset password rejects mismatched confirmation before sending a request
ok 4 - reset password rejects mismatched confirmation before sending a request
  ---
  duration_ms: 0.434831
  type: 'test'
  ...
# Subtest: expired CSRF is refreshed and the rejected POST is retried only once
ok 5 - expired CSRF is refreshed and the rejected POST is retried only once
  ---
  duration_ms: 0.428932
  type: 'test'
  ...
# Subtest: simultaneous expired CSRF responses share one refresh across distinct POST actions
ok 6 - simultaneous expired CSRF responses share one refresh across distinct POST actions
  ---
  duration_ms: 1.959274
  type: 'test'
  ...
# Subtest: non-CSRF server errors are not retried
ok 7 - non-CSRF server errors are not retried
  ---
  duration_ms: 0.285237
  type: 'test'
  ...
# Subtest: me returns a safe unauthenticated projection
ok 8 - me returns a safe unauthenticated projection
  ---
  duration_ms: 0.652648
  type: 'test'
  ...
# Subtest: profile can be fetched using the authenticated session
ok 9 - profile can be fetched using the authenticated session
  ---
  duration_ms: 0.366689
  type: 'test'
  ...
# Subtest: profile updates use CSRF-protected POST and agreed field names
ok 10 - profile updates use CSRF-protected POST and agreed field names
  ---
  duration_ms: 0.620439
  type: 'test'
  ...
# Subtest: profile update refuses omitted bio or visibility to prevent accidental data reset
ok 11 - profile update refuses omitted bio or visibility to prevent accidental data reset
  ---
  duration_ms: 0.348282
  type: 'test'
  ...
# Subtest: profile photo client rejects unsupported MIME types before requesting CSRF
ok 12 - profile photo client rejects unsupported MIME types before requesting CSRF
  ---
  duration_ms: 0.319699
  type: 'test'
  ...
# Subtest: public member detail uses validated numeric SkillNova ID and same-origin GET
ok 13 - public member detail uses validated numeric SkillNova ID and same-origin GET
  ---
  duration_ms: 0.309253
  type: 'test'
  ...
# Subtest: member directory request includes pagination and same-origin credentials
ok 14 - member directory request includes pagination and same-origin credentials
  ---
  duration_ms: 0.250776
  type: 'test'
  ...
# Subtest: account overview uses the authenticated account endpoint
ok 15 - account overview uses the authenticated account endpoint
  ---
  duration_ms: 0.154031
  type: 'test'
  ...
# Subtest: account overview client calls the registered account GET route
ok 16 - account overview client calls the registered account GET route
  ---
  duration_ms: 0.426539
  type: 'test'
  ...
# Subtest: customer cancellation sends order ID, reason, note and CSRF to member endpoint
ok 17 - customer cancellation sends order ID, reason, note and CSRF to member endpoint
  ---
  duration_ms: 0.252599
  type: 'test'
  ...
# Subtest: member order list uses own-orders endpoint, pagination and same-origin credentials
ok 18 - member order list uses own-orders endpoint, pagination and same-origin credentials
  ---
  duration_ms: 0.188021
  type: 'test'
  ...
# Subtest: member can request delivery details for an own order using the dedicated endpoint
ok 19 - member can request delivery details for an own order using the dedicated endpoint
  ---
  duration_ms: 0.293099
  type: 'test'
  ...
# Subtest: member delivery lookup rejects malformed order IDs before network access
ok 20 - member delivery lookup rejects malformed order IDs before network access
  ---
  duration_ms: 0.288612
  type: 'test'
  ...
# Subtest: customer support message uses PHP endpoint, same-origin session and CSRF token
ok 21 - customer support message uses PHP endpoint, same-origin session and CSRF token
  ---
  duration_ms: 0.216545
  type: 'test'
  ...
# Subtest: Bangladesh supplier order uses authenticated member endpoint and CSRF
ok 22 - Bangladesh supplier order uses authenticated member endpoint and CSRF
  ---
  duration_ms: 0.32069
  type: 'test'
  ...
# Subtest: supplier order rejects invalid listing, quantity and request key before network access
ok 23 - supplier order rejects invalid listing, quantity and request key before network access
  ---
  duration_ms: 0.335332
  type: 'test'
  ...
# Subtest: member payment history uses the private own-payment endpoint
ok 24 - member payment history uses the private own-payment endpoint
  ---
  duration_ms: 0.22706
  type: 'test'
  ...
# Subtest: member payment reference submission sends validated fields with CSRF
ok 25 - member payment reference submission sends validated fields with CSRF
  ---
  duration_ms: 0.295342
  type: 'test'
  ...
# Subtest: payment reference client rejects malformed values before network access
ok 26 - payment reference client rejects malformed values before network access
  ---
  duration_ms: 0.125819
  type: 'test'
  ...
# Subtest: late concurrent 419 reuses a CSRF token already refreshed by another request
ok 27 - late concurrent 419 reuses a CSRF token already refreshed by another request
  ---
  duration_ms: 0.866077
  type: 'test'
  ...
1..27
# tests 27
# suites 0
# pass 27
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 98.684659
TAP version 13
# Subtest: direct site visit shows optional manual referral field
ok 1 - direct site visit shows optional manual referral field
  ---
  duration_ms: 6.560675
  type: 'test'
  ...
# Subtest: valid referral link supplies normalized code and hides manual field
ok 2 - valid referral link supplies normalized code and hides manual field
  ---
  duration_ms: 1.11541
  type: 'test'
  ...
# Subtest: invalid referral link does not fall back to manual code field
ok 3 - invalid referral link does not fall back to manual code field
  ---
  duration_ms: 2.538092
  type: 'test'
  ...
# Subtest: duplicate referral parameters are rejected as ambiguous
ok 4 - duplicate referral parameters are rejected as ambiguous
  ---
  duration_ms: 0.215853
  type: 'test'
  ...
# Subtest: unrelated query parameters do not create referral attribution
ok 5 - unrelated query parameters do not create referral attribution
  ---
  duration_ms: 0.244015
  type: 'test'
  ...
# Subtest: malformed URL is marked invalid without inventing a referral code
ok 6 - malformed URL is marked invalid without inventing a referral code
  ---
  duration_ms: 0.136474
  type: 'test'
  ...
1..6
# tests 6
# suites 0
# pass 6
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 79.538155
TAP version 13
# Subtest: support client submits member message with CSRF token
ok 1 - support client submits member message with CSRF token
  ---
  duration_ms: 2.220786
  type: 'test'
  ...
# Subtest: support client reads member conversations separately
ok 2 - support client reads member conversations separately
  ---
  duration_ms: 0.285587
  type: 'test'
  ...
# Subtest: support client rejects empty replies before network
ok 3 - support client rejects empty replies before network
  ---
  duration_ms: 0.456724
  type: 'test'
  ...
# Subtest: support client admin reply and status requests use admin endpoint
ok 4 - support client admin reply and status requests use admin endpoint
  ---
  duration_ms: 0.30717
  type: 'test'
  ...
# Subtest: admin inbox exposes server permission and pagination metadata to the panel
ok 5 - admin inbox exposes server permission and pagination metadata to the panel
  ---
  duration_ms: 0.36708
  type: 'test'
  ...
# Subtest: member conversation request does not accept another member identifier
ok 6 - member conversation request does not accept another member identifier
  ---
  duration_ms: 0.139579
  type: 'test'
  ...
# Subtest: owner support permission client loads permission rows
ok 7 - owner support permission client loads permission rows
  ---
  duration_ms: 0.211847
  type: 'test'
  ...
# Subtest: owner support permission updates use CSRF-protected dedicated endpoint
ok 8 - owner support permission updates use CSRF-protected dedicated endpoint
  ---
  duration_ms: 0.286649
  type: 'test'
  ...
# Subtest: owner support permission client rejects reply without view before network
ok 9 - owner support permission client rejects reply without view before network
  ---
  duration_ms: 0.453829
  type: 'test'
  ...
# Subtest: support client sends internal note in admin-only status update
ok 10 - support client sends internal note in admin-only status update
  ---
  duration_ms: 0.452397
  type: 'test'
  ...
# Subtest: support client saves an internal note through a distinct admin action
ok 11 - support client saves an internal note through a distinct admin action
  ---
  duration_ms: 0.258668
  type: 'test'
  ...
1..11
# tests 11
# suites 0
# pass 11
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 78.273145
TAP version 13
# Subtest: initializes in login mode and toggles registration fields
ok 1 - initializes in login mode and toggles registration fields
  ---
  duration_ms: 1.674648
  type: 'test'
  ...
# Subtest: register sends E.164 WhatsApp and returns to login mode
ok 2 - register sends E.164 WhatsApp and returns to login mode
  ---
  duration_ms: 0.686969
  type: 'test'
  ...
# Subtest: blocks weak password before registration request
ok 3 - blocks weak password before registration request
  ---
  duration_ms: 0.211476
  type: 'test'
  ...
# Subtest: login calls authenticated callback with returned member
ok 4 - login calls authenticated callback with returned member
  ---
  duration_ms: 0.282343
  type: 'test'
  ...
# Subtest: forgot password requires an email and uses generic success response
ok 5 - forgot password requires an email and uses generic success response
  ---
  duration_ms: 0.302422
  type: 'test'
  ...
# Subtest: restores an existing PHP session through the session callback
ok 6 - restores an existing PHP session through the session callback
  ---
  duration_ms: 0.221892
  type: 'test'
  ...
# Subtest: logout button calls PHP logout and signed-out callback
ok 7 - logout button calls PHP logout and signed-out callback
  ---
  duration_ms: 0.255112
  type: 'test'
  ...
# Subtest: session restore reports unauthenticated without invoking callback
ok 8 - session restore reports unauthenticated without invoking callback
  ---
  duration_ms: 0.252989
  type: 'test'
  ...
# Subtest: shows resend verification for an unverified member and sends to entered email
ok 9 - shows resend verification for an unverified member and sends to entered email
  ---
  duration_ms: 0.498086
  type: 'test'
  ...
# Subtest: resend verification asks for an email before calling the API
ok 10 - resend verification asks for an email before calling the API
  ---
  duration_ms: 0.642662
  type: 'test'
  ...
# Subtest: forgot password ignores repeated taps while a request is pending
ok 11 - forgot password ignores repeated taps while a request is pending
  ---
  duration_ms: 0.254061
  type: 'test'
  ...
# Subtest: prevents login/register mode switching while an authentication request is pending
ok 12 - prevents login/register mode switching while an authentication request is pending
  ---
  duration_ms: 0.174882
  type: 'test'
  ...
# Subtest: automatically applies a valid referral link and hides manual code input
ok 13 - automatically applies a valid referral link and hides manual code input
  ---
  duration_ms: 0.502092
  type: 'test'
  ...
# Subtest: direct registration keeps optional manual referral code
ok 14 - direct registration keeps optional manual referral code
  ---
  duration_ms: 0.182263
  type: 'test'
  ...
# Subtest: invalid referral link blocks registration before API request
ok 15 - invalid referral link blocks registration before API request
  ---
  duration_ms: 0.197285
  type: 'test'
  ...
1..15
# tests 15
# suites 0
# pass 15
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 84.396982
PASS - Dedicated admin allowlist table
PASS - Product currency is BDT/MYR
PASS - Admin allowlist checked server-side
PASS - Endpoint enforces admin permission
PASS - POST CSRF enforced
PASS - JSON content type enforced
PASS - Prepared SQL used
PASS - Stock integer validated
PASS - Product status allowlist
PASS - Pagination capped at 100
10 checks passed.
Public catalog static checks: 8/8 passed
Public catalog frontend contract gap checks: 7/7 passed
Public course catalog static checks: 10/10 passed
Admin course catalog static checks: 12/12 passed
Course access static checks: 18/18 passedPASS: video endpoint requires authenticated PHP session
PASS: video endpoint never accepts member id from request
PASS: video authorization checks active course and grant
PASS: storage key is strictly validated
PASS: private media root comes from server environment
PASS: path is confined beneath private course-videos directory
PASS: stored SHA-256 digest must be valid before delivery
PASS: actual video bytes are checked against stored SHA-256 digest
PASS: integrity failure stops delivery before range streaming
PASS: byte range support is present for video seeking
PASS: private response is not cacheable
PASS: asset table links to course and uploader
PASS: asset size is limited to 500 MiB
13 private course video checks; 0 failed.
PASS - member video list filters published assets
PASS - member video list requires active course
PASS - member video list requires active unexpired grant
PASS - member list endpoint requires login
PASS - member list endpoint returns video metadata only
PASS - video panel uses protected streaming endpoint
PASS - video panel does not expose storage paths or hashes
PASS - member learning page exists and is not indexed
PASS - page loads isolated PHP session client
PASS - page requires successful PHP login before showing videos
PASS - page provides logout through PHP session client
PASS - page provides password reset using the same PHP auth client
PASS - member video list endpoint has stable root route
PASS - video panel is mounted only after authenticated session
PASS - page does not initialize Firebase
PASS - video panel uses protected streaming endpoint
PASS: learning profile section exists
PASS: learning profile status is accessible
PASS: refresh control exists
PASS: client requests own course endpoint
PASS: page loads learning profile after login
PASS: course names rendered as text content
PASS: empty course state is explained
PASS: stale requests are guarded
PASS: endpoint requires a signed-in member
PASS: service returns only currently active granted courses
10/10 checks passed
PASS: upload requires authenticated session
PASS: upload is restricted to active owner allowlist
PASS: upload requires CSRF token
PASS: upload validates active course
PASS: upload verifies actual MIME with finfo
PASS: upload supports only explicit video formats
PASS: upload enforces 500 MiB maximum
PASS: upload uses server generated random storage key
PASS: upload stores outside public_html using private root
PASS: uploaded asset starts as draft
PASS: upload and audit row share transaction
PASS: failed database write removes stored file
PASS: audit migration has actor and asset foreign keys
PASS: root route maps upload endpoint
14 admin course video upload checks; 0 failed.
TAP version 13
# Subtest: member course list uses the member-only endpoint
ok 1 - member course list uses the member-only endpoint
  ---
  duration_ms: 2.780815
  type: 'test'
  ...
# Subtest: grant obtains CSRF and sends owner action with same-origin credentials
ok 2 - grant obtains CSRF and sends owner action with same-origin credentials
  ---
  duration_ms: 0.544265
  type: 'test'
  ...
# Subtest: grant rejects invalid identifiers before network access
ok 3 - grant rejects invalid identifiers before network access
  ---
  duration_ms: 0.691546
  type: 'test'
  ...
# Subtest: revoke retries once after an expired CSRF token
ok 4 - revoke retries once after an expired CSRF token
  ---
  duration_ms: 0.436314
  type: 'test'
  ...
# Subtest: Owner grant list sends the selected filter and validates the returned collection
ok 5 - Owner grant list sends the selected filter and validates the returned collection
  ---
  duration_ms: 0.548902
  type: 'test'
  ...
# Subtest: Owner grant list rejects an unknown filter before network access
ok 6 - Owner grant list rejects an unknown filter before network access
  ---
  duration_ms: 0.267421
  type: 'test'
  ...
# Subtest: single-course access check requests only the selected course and returns a boolean
ok 7 - single-course access check requests only the selected course and returns a boolean
  ---
  duration_ms: 0.362663
  type: 'test'
  ...
# Subtest: single-course access check rejects invalid IDs before network access
ok 8 - single-course access check rejects invalid IDs before network access
  ---
  duration_ms: 0.233139
  type: 'test'
  ...
# Subtest: single-course access check rejects malformed server authorization responses
ok 9 - single-course access check rejects malformed server authorization responses
  ---
  duration_ms: 0.358337
  type: 'test'
  ...
1..9
# tests 9
# suites 0
# pass 9
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 76.824075
TAP version 13
# Subtest: Owner course access panel renders separate grant and revoke controls
ok 1 - Owner course access panel renders separate grant and revoke controls
  ---
  duration_ms: 1.980015
  type: 'test'
  ...
# Subtest: grant submission sends member/course IDs and displays returned grant ID
ok 2 - grant submission sends member/course IDs and displays returned grant ID
  ---
  duration_ms: 0.648631
  type: 'test'
  ...
# Subtest: destroyed panel clears its root and blocks later interactions
ok 3 - destroyed panel clears its root and blocks later interactions
  ---
  duration_ms: 0.412889
  type: 'test'
  ...
1..3
# tests 3
# suites 0
# pass 3
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 72.226099
Public catalog panel static checks: 10/10 passed
TAP version 13
# Subtest: loads CSRF token before saving a product
ok 1 - loads CSRF token before saving a product
  ---
  duration_ms: 1.228109
  type: 'test'
  ...
# Subtest: lists products with explicit filters and same-origin credentials
ok 2 - lists products with explicit filters and same-origin credentials
  ---
  duration_ms: 0.432177
  type: 'test'
  ...
# Subtest: surfaces server-side permission errors
ok 3 - surfaces server-side permission errors
  ---
  duration_ms: 0.691616
  type: 'test'
  ...
1..3
# tests 3
# suites 0
# pass 3
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 59.8872
TAP version 13
# Subtest: requests the public catalog with safe GET filters
ok 1 - requests the public catalog with safe GET filters
  ---
  duration_ms: 0.927008
  type: 'test'
  ...
# Subtest: rejects invalid filters before making a request
ok 2 - rejects invalid filters before making a request
  ---
  duration_ms: 0.388502
  type: 'test'
  ...
# Subtest: rejects invalid server responses
ok 3 - rejects invalid server responses
  ---
  duration_ms: 0.257505
  type: 'test'
  ...
1..3
# tests 3
# suites 0
# pass 3
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 63.001894
PASS - Panel module exports mount function
PASS - Uses the API client
PASS - Has product status filters
PASS - Supports currency input
PASS - Supports stock quantity
PASS - Uses textContent for untrusted text
PASS - Does not inject HTML strings
PASS - Prevents duplicate form submissions
PASS - Supports reload and cleanup
9 UI checks; 0 failed.
Admin order management static checks: 27 passed
Admin manual refund evidence static checks: 22 passed
Payment approval safety gate: 6 checks passed
Payment submission workflow static checks: 34 passed
Admin payment review console static checks: 21 passed
Admin order panel UI checks: 13 passed
TAP version 13
# Subtest: requests order page with status, cursor and same-origin credentials
ok 1 - requests order page with status, cursor and same-origin credentials
  ---
  duration_ms: 1.147538
  type: 'test'
  ...
# Subtest: surfaces server-side authorization errors
ok 2 - surfaces server-side authorization errors
  ---
  duration_ms: 1.43551
  type: 'test'
  ...
# Subtest: requests audit history for the selected order
ok 3 - requests audit history for the selected order
  ---
  duration_ms: 0.218337
  type: 'test'
  ...
# Subtest: fulfillment update fetches CSRF token and sends a same-origin POST
ok 4 - fulfillment update fetches CSRF token and sends a same-origin POST
  ---
  duration_ms: 0.353169
  type: 'test'
  ...
# Subtest: manual refund evidence uses CSRF and never sends amount or currency from browser
ok 5 - manual refund evidence uses CSRF and never sends amount or currency from browser
  ---
  duration_ms: 0.313259
  type: 'test'
  ...
# Subtest: requests private delivery details only through the dedicated order lookup
ok 6 - requests private delivery details only through the dedicated order lookup
  ---
  duration_ms: 0.219038
  type: 'test'
  ...
1..6
# tests 6
# suites 0
# pass 6
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 68.224306
PASS: customer ownership is enforced
PASS: only pending orders may be cancelled
PASS: reason allowlist exists
PASS: other reason requires note
PASS: paid orders are not customer-cancelled
PASS: reserved stock is restored transactionally
PASS: status update is conditional
PASS: audit is written
PASS: transaction is rolled back on error
PASS: endpoint verifies CSRF
PASS: endpoint requires authenticated member
PASS: endpoint only accepts POST for cancellation
12 checks; 0 failures.
PASS: member ownership is part of every order query
PASS: cursor lookup is restricted to the same member
PASS: only safe order display fields are selected
PASS: delivery details query is restricted to the owning member
PASS: delivery details bind the authenticated member ID
PASS: private delivery response disables browser and intermediary caching
PASS: delivery details are fetched with no-store cache policy
PASS: delivery details are returned only through the dedicated lookup
PASS: pagination is bounded
PASS: cursor format is validated
PASS: list endpoint requires authenticated session
PASS: GET route returns member-scoped list
PASS: POST cancellation remains CSRF protected
13 checks; 0 failures.
TAP version 13
# Subtest: renders bilingual cancellation title, reasons and requested explanation copy
ok 1 - renders bilingual cancellation title, reasons and requested explanation copy
  ---
  duration_ms: 1.944242
  type: 'test'
  ...
# Subtest: requires an explanation only when Other is selected
ok 2 - requires an explanation only when Other is selected
  ---
  duration_ms: 0.270515
  type: 'test'
  ...
# Subtest: blocks Other submission without explanation and submits bilingual reason key with note
ok 3 - blocks Other submission without explanation and submits bilingual reason key with note
  ---
  duration_ms: 0.80787
  type: 'test'
  ...
# Subtest: mount helper confirms then sends order ID through authenticated client
ok 4 - mount helper confirms then sends order ID through authenticated client
  ---
  duration_ms: 0.519147
  type: 'test'
  ...
# Subtest: mount helper rejects invalid order IDs and missing authenticated client
ok 5 - mount helper rejects invalid order IDs and missing authenticated client
  ---
  duration_ms: 0.569082
  type: 'test'
  ...
1..5
# tests 5
# suites 0
# pass 5
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 57.690184
TAP version 13
# Subtest: renders own order fields safely and bilingual status without private delivery data
ok 1 - renders own order fields safely and bilingual status without private delivery data
  ---
  duration_ms: 21.404186
  type: 'test'
  ...
# Subtest: shows empty state and supports explicit refresh
ok 2 - shows empty state and supports explicit refresh
  ---
  duration_ms: 19.842367
  type: 'test'
  ...
# Subtest: refresh disposes previous cancellation forms and does not trust malformed pagination metadata
ok 3 - refresh disposes previous cancellation forms and does not trust malformed pagination metadata
  ---
  duration_ms: 20.945258
  type: 'test'
  ...
# Subtest: fetches a member delivery address only after explicit click and clears it when hidden
ok 4 - fetches a member delivery address only after explicit click and clears it when hidden
  ---
  duration_ms: 21.343726
  type: 'test'
  ...
# Subtest: shows a safe error when own delivery details cannot be loaded
ok 5 - shows a safe error when own delivery details cannot be loaded
  ---
  duration_ms: 21.156948
  type: 'test'
  ...
# Subtest: destroying the panel while delivery details are loading prevents private data from reappearing
ok 6 - destroying the panel while delivery details are loading prevents private data from reappearing
  ---
  duration_ms: 21.023761
  type: 'test'
  ...
# Subtest: hiding delivery details while the request is pending prevents late private data from being inserted
ok 7 - hiding delivery details while the request is pending prevents late private data from being inserted
  ---
  duration_ms: 20.460703
  type: 'test'
  ...
# Subtest: refreshing orders while delivery details are pending prevents stale card data from being inserted
ok 8 - refreshing orders while delivery details are pending prevents stale card data from being inserted
  ---
  duration_ms: 21.24648
  type: 'test'
  ...
# Subtest: destroying the panel while the order list is loading prevents late order data from being inserted
ok 9 - destroying the panel while the order list is loading prevents late order data from being inserted
  ---
  duration_ms: 2.068318
  type: 'test'
  ...
# Subtest: late order-list failures do not write errors into a destroyed panel
ok 10 - late order-list failures do not write errors into a destroyed panel
  ---
  duration_ms: 1.851172
  type: 'test'
  ...
# Subtest: manual refresh supersedes an in-flight initial order request
ok 11 - manual refresh supersedes an in-flight initial order request
  ---
  duration_ms: 1.763562
  type: 'test'
  ...
# Subtest: shows a clear Bengali customer message when supplier verification finds no stock
ok 12 - shows a clear Bengali customer message when supplier verification finds no stock
  ---
  duration_ms: 20.936076
  type: 'test'
  ...
# Subtest: shows supplier availability confirmation only for supplier-verified pending-payment orders
ok 13 - shows supplier availability confirmation only for supplier-verified pending-payment orders
  ---
  duration_ms: 21.010056
  type: 'test'
  ...
# Subtest: payment safety notice is limited to unpaid pending-payment orders and no payment action is offered
ok 14 - payment safety notice is limited to unpaid pending-payment orders and no payment action is offered
  ---
  duration_ms: 21.272428
  type: 'test'
  ...
1..14
# tests 14
# suites 0
# pass 14
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 292.837857
PASS - admin delivery lookup selects only delivery fields
PASS - admin delivery access is recorded in order audit
PASS - admin delivery details fail closed if audit write fails
PASS - admin endpoint requires active allowlisted admin before lookup
PASS - admin endpoint exposes dedicated delivery lookup
PASS - member order list excludes private delivery phone and address
PASS - delivery lookup validates order identifier
PASS - admin order list does not select private delivery fields
PASS - admin panel reveals delivery only after explicit click
PASS - admin client has dedicated delivery lookup
PASS: only Owner or explicitly permitted Admin can manage videos
PASS: GET and POST are the only allowed methods
PASS: listing is private and bounded
PASS: listing does not expose storage key or checksum
PASS: status changes require CSRF
PASS: only publish and disable actions are accepted
PASS: publish requires active course
PASS: status change locks asset row
PASS: status update and audit are in one transaction
PASS: audit records previous and new status
PASS: audit schema supports publish and disable actions
PASS: stable root route exists
12 admin course video management checks; 0 failed.
PASS client uses same-origin credentials
PASS client obtains CSRF before status changes
PASS client supports publish and disable endpoint actions
PASS panel renders untrusted text using textContent
PASS panel provides publish action
PASS panel provides disable action
PASS endpoint permits Owner or explicitly authorized Admin
PASS endpoint records status changes in audit
RESULT 8/8
PASS console mounts shared video management panel
PASS console mounts permission editor only for Owner
PASS console probes server-side Owner permission
PASS client treats only HTTP 403 as non-Owner
PASS console keeps server authorization as authority
PASS Admin video panel remains separately mountable
PASS Owner permission panel remains separately mountable
RESULT 7/7
TAP version 13
# Subtest: loads private video list with filter and same-origin credentials
ok 1 - loads private video list with filter and same-origin credentials
  ---
  duration_ms: 3.545951
  type: 'test'
  ...
# Subtest: loads CSRF before publishing and sends asset id/action
ok 2 - loads CSRF before publishing and sends asset id/action
  ---
  duration_ms: 23.722909
  type: 'test'
  ...
# Subtest: surfaces server authorization failures
ok 3 - surfaces server authorization failures
  ---
  duration_ms: 0.751295
  type: 'test'
  ...
# Subtest: loads owner-only permission audit history
ok 4 - loads owner-only permission audit history
  ---
  duration_ms: 0.30047
  type: 'test'
  ...
# Subtest: identifies Owner from permission endpoint response
ok 5 - identifies Owner from permission endpoint response
  ---
  duration_ms: 0.23393
  type: 'test'
  ...
# Subtest: identifies non-Owner only from explicit HTTP 403
ok 6 - identifies non-Owner only from explicit HTTP 403
  ---
  duration_ms: 0.156445
  type: 'test'
  ...
# Subtest: does not misclassify database or server errors as non-Owner
ok 7 - does not misclassify database or server errors as non-Owner
  ---
  duration_ms: 0.177747
  type: 'test'
  ...
# Subtest: refreshes an expired CSRF token once before retrying video status changes
ok 8 - refreshes an expired CSRF token once before retrying video status changes
  ---
  duration_ms: 0.614591
  type: 'test'
  ...
# Subtest: refreshes an expired CSRF token before retrying a multipart video upload
ok 9 - refreshes an expired CSRF token before retrying a multipart video upload
  ---
  duration_ms: 1.476051
  type: 'test'
  ...
1..9
# tests 9
# suites 0
# pass 9
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 100.673423
TAP version 13
# Subtest: accepts supported video types
ok 1 - accepts supported video types
  ---
  duration_ms: 0.82146
  type: 'test'
  ...
# Subtest: accepts supported extension when mobile browser omits MIME type
ok 2 - accepts supported extension when mobile browser omits MIME type
  ---
  duration_ms: 0.115543
  type: 'test'
  ...
# Subtest: rejects missing, empty and oversized files
ok 3 - rejects missing, empty and oversized files
  ---
  duration_ms: 0.20007
  type: 'test'
  ...
# Subtest: rejects unsupported extensions and mismatched MIME types
ok 4 - rejects unsupported extensions and mismatched MIME types
  ---
  duration_ms: 0.192629
  type: 'test'
  ...
1..4
# tests 4
# suites 0
# pass 4
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 60.891194
PASS - permission defaults off
PASS - only active admin role is eligible
PASS - owner-only permission change
PASS - permission updates audited
PASS - audit history survives admin role removal
PASS - permission changes transactional
PASS - upload accepts owner or permitted admin
PASS - video management accepts owner or permitted admin
PASS - owner UI can toggle permission
PASS - permission checkbox is interactive by default
PASS - permission toggle rolls back on API failure
PASS - permission audit refreshes after successful change
PASS - audit refresh queues while another history request is active
PASS - permission panel prevents updates after destroy
PASS - permission audit can be listed
PASS - owner UI displays permission history
PASS - client calls permission endpoint
PASS - permission endpoint has root route
18 checks, 0 failures
PASS private sibling directory is accepted
PASS directory inside public root is rejected
PASS public root itself is rejected
PASS course video directory is created with private path
PASS course video directory permissions are owner-only
PASS supplier receipt directory is created outside public root
PASS supplier receipt directory permissions are owner-only
PASS public-root directory is rejected before creating video storage
PASS symlink configured root is rejected
PASS upload endpoint enforces storage outside document root
PASS delivery endpoint enforces same private storage boundary
PASS upload endpoint fails closed when private file permissions cannot be set
PASS storage directory fails closed unless owner-only permissions are verified
RESULT 13/13
PASS - member order container is present
PASS - order panel module is imported
PASS - orders mount with authenticated PHP client
PASS - order panel destroyed on sign out
PASS - panel uses member-scoped order API
PASS - customer cancellation remains pending-only
PASS - supplier order has a customer-friendly success label
PASS - supplier order explains admin verification without promising final confirmation
PASS - private delivery details are opt-in
PASS - member Support Center root is present
PASS - support panel module is imported
PASS - support panel mounts after authenticated session
PASS - support panel is destroyed on sign out
PASS - member can submit a support message
PASS - member sees own conversations only through member API
PASS - panel avoids unsafe HTML rendering
PASS - WhatsApp contact is kept separate from Support Center
PASS console page exists and noindex
PASS admin inbox mount
PASS owner permission mount
PASS server session required
PASS logout destroys panels
PASS permission action is explicit
PASS separate inbox and permissions roots
PASS no direct Firebase import
PASS separate license table
PASS audit table
PASS unique request id
PASS only approved durations
PASS weekly limit constrained
PASS owner allowlist check
PASS manual issuance only
PASS transaction and audit
PASS revocation enforced
PASS member-scoped list
PASS member license response includes package duration
PASS member panel displays package duration and bilingual English-formatted start date
PASS member panel displays future update entitlement
PASS admin endpoint csrf
PASS admin endpoint owner check
PASS member endpoint login required
PASS member panel added
PASS member panel mounted
PASS member API client
PASS safe text rendering
PASS no checkout/payment action
PASS weekly packages limited to 50 or 100
PASS owner console page exists
PASS owner issue and revoke UI exists
PASS audit history UI exists
PASS admin API uses same-origin CSRF
PASS creator license endpoints have root routes
PASS audit endpoint is owner-only
28/28 checks\nPASS separate private creator asset table
PASS only two supported license types
PASS published videos only
PASS active and unexpired license required
PASS agency rights include all creator video rights
PASS reseller right restricted to reseller assets
PASS storage key never supplied by client
PASS member list requires session
PASS member video list includes own license status separately
PASS member video UI distinguishes active license from empty published library
PASS member video UI formats license dates in English with Bangladesh timezone
PASS member stream requires session
PASS private media root outside document root
PASS creator directory private permissions
PASS file size and sha256 integrity checked
PASS range streaming supported
PASS member UI mounted only in signed-in learning panel
PASS UI streams through protected endpoint
PASS route aliases added
19/19 checks\nPASS list requests carry monotonically increasing identity
PASS stale list responses are ignored
PASS list filter is captured per request
PASS pagination controls lock during load
PASS audit requests are tracked independently
PASS stale audit responses are ignored
PASS removed cards do not receive late audit results
PASS destroy invalidates pending work
PASS destroyed panel never receives error updates
9/9 checks\nPASS: member license panel has bilingual start-date label
PASS: member license panel has bilingual expiry-date label
PASS: member license panel formats dates in English
PASS: member license panel uses Bangladesh timezone
PASS: member video panel has bilingual start-date label
PASS: member video panel has bilingual expiry-date label
PASS: member video panel formats dates in English
PASS: member video panel uses Bangladesh timezone
8 checks; 0 failed.
PASS - CLI-only guard
PASS - email argument validation
PASS - MySQL DSN restriction
PASS - active member required
PASS - member row locked
PASS - existing admin rejected
PASS - owner role assigned server-side
PASS - transaction commit
PASS - rollback on failure
PASS - no web route or request body promotion
10 checks, 0 failures
PASS - Firebase App SDK remains explicitly tracked
PASS - Firebase Auth SDK remains explicitly tracked
PASS - Firebase Firestore SDK remains explicitly tracked
PASS - Firebase Functions SDK remains explicitly tracked
PASS - Firebase Storage SDK remains explicitly tracked
PASS - 43 callable endpoints are inventoried
PASS - callable inventory: bootstrapOwner
PASS - callable inventory: setAdminRole
PASS - callable inventory: listStaleAdminRoleChangeLocks
PASS - callable inventory: reconcileAdminRoleChangeLock
PASS - callable inventory: saveCatalogItem
PASS - callable inventory: listAdminCatalogItems
PASS - callable inventory: saveManagedContentItem
PASS - callable inventory: listManagedContentItems
PASS - callable inventory: setManagedContentVisibility
PASS - callable inventory: deleteManagedContentItem
PASS - callable inventory: createPendingOrder
PASS - callable inventory: cancelPendingOrder
PASS - callable inventory: getMyOrders
PASS - callable inventory: listAdminOrders
PASS - callable inventory: getCommissionPolicy
PASS - callable inventory: setCommissionPolicy
PASS - callable inventory: getMyReferralInfo
PASS - callable inventory: attachSignupReferral
PASS - callable inventory: getMyCourseAccess
PASS - callable inventory: getOwnerPremiumCommunitySettings
PASS - callable inventory: saveOwnerPremiumCommunitySettings
PASS - callable inventory: getMyPremiumCommunityAccess
PASS - callable inventory: searchPremiumAiTools
PASS - callable inventory: listMyAvailableVideos
PASS - callable inventory: getMyManagedVideoAccess
PASS - callable inventory: grantCreatorVideoLicense
PASS - callable inventory: revokeCreatorVideoLicense
PASS - callable inventory: getMyCreatorVideoLicense
PASS - callable inventory: getMyPremiumLiveClasses
PASS - callable inventory: getPublicLiveClassSchedule
PASS - callable inventory: getPublicVideos
PASS - callable inventory: registerForLiveClass
PASS - callable inventory: refreshMyPublicLearningProfile
PASS - callable inventory: listCourseEntitlementsForAdmin
PASS - callable inventory: updateCourseAccessExpiry
PASS - callable inventory: setDepartmentCustomerRelationshipRevocation
PASS - callable inventory: getOwnerNotifications
PASS - callable inventory: listSecurityAuditEvents
PASS - callable inventory: markOwnerNotificationHandled
PASS - callable inventory: submitSupportMessage
PASS - callable inventory: searchMembersForOwner
PASS - callable inventory: indexNextMembersForOwner
PASS - callable inventory: backfillPublicMemberDirectoryForOwner
PASS - migration is not falsely marked complete
PASS - PHP plus MySQL remains target
51 checks, 0 failures
PASS: creation service exists
PASS: transaction wraps order creation
PASS: active member required
PASS: only active product selected
PASS: product row locked
PASS: stock checked before order
PASS: stock reserved atomically
PASS: order records reservation
PASS: audit records creation
PASS: cancellation restores reserved stock
PASS: cancellation marks reservation released
PASS: cancellation and restore share transaction
PASS: cancellation audit records inventory adjustment
13 checks, 13 passed, 0 failed.
PASS: endpoint imports creation service
PASS: POST action dispatches product creation
PASS: product id validated as positive integer
PASS: quantity bounded to 1..10
PASS: creation uses authenticated member id
PASS: creation returns HTTP 201
PASS: unsupported actions rejected
PASS: client exposes createProductOrder
PASS: client sends CSRF token
PASS: client retries after expired CSRF
10 checks, 10 passed, 0 failed.
PASS: legacy homepage gathers a delivery address
PASS: legacy homepage sends deliveryAddress to its callable
PASS: v307 PHP product endpoint accepts structured delivery input
PASS: v307 PHP product creation persists delivery columns
PASS: v308 PHP catalog panel collects all delivery details
PASS: v308 PHP auth client sends normalized delivery payload
PASS: orders schema already contains delivery columns
PASS: admin delivery reader uses stored delivery columns
PASS: member delivery reader uses stored delivery columns
PASS: v306 gap audit remains preserved as historical evidence
10 checks, 10 passed, 0 failed.
PASS: address fields validated
PASS: address fields persisted
PASS: idempotency hash includes address
PASS: replay returns stored address
PASS: phone validated
PASS: endpoint accepts delivery_address
PASS: endpoint passes address to service
PASS: MYR affiliate path excluded
8 checks, 8 passed, 0 failed.
PASS: PHP product-order route exists
PASS: route requires signed-in member
PASS: route checks CSRF
PASS: route validates product ID and bounded quantity (1..10)
PASS: order service locks active product row
PASS: order service atomically reserves stock
PASS: order service uses idempotency request key
PASS: separate PHP panel calls PHP order client
PASS: separate panel retains success if later refresh fails
PASS: affiliate listing keeps separate domain
PASS: legacy homepage still identified as Firebase-bound
11 checks, 11 passed, 0 failed.
Public catalog order integration static checks: 19/19 passed
PASS: migration creates member-scoped request records
PASS: request key is constrained to 32 lowercase hex characters
PASS: request hash and order are uniquely linked
PASS: service validates request key
PASS: same request replays original order
PASS: key reuse with different payload is rejected
PASS: request record commits with stock and order transaction
PASS: endpoint requires a request key
PASS: client sends same caller-provided key
PASS: catalog retains request key after failed network attempt
10 checks, 10 passed, 0 failed.
Admin order panel lifecycle static checks: 24/24 passed
Three-market architecture decision static checks: 10/10 passed
PASS: 12 market listing schema safety checks. 
PASS - Dedicated market listing endpoint
PASS - Login required
PASS - Admin permission checked server-side
PASS - POST CSRF enforced
PASS - JSON content type and size enforced
PASS - Prepared statements used
PASS - Bangladesh forced to BDT supplier fulfillment
PASS - Malaysia forced to MYR affiliate fulfillment
PASS - Affiliate URL requires HTTPS
PASS - Affiliate URL rejects embedded credentials
PASS - Supplier reference required
PASS - Active supplier can be associated with a market listing
PASS - Published supplier listing requires supplier assignment
PASS - Supplier confirmation always required
PASS - Public listing status allowlist
PASS - Listing uniqueness protected by migration
PASS - Product must exist before listing
17 checks passed.
PASS - Market panel uses dedicated client
PASS - Bangladesh market option exists
PASS - Malaysia market option exists
PASS - International market option exists
PASS - Supplier reference field exists
PASS - Affiliate HTTPS URL field exists
PASS - Market and fulfillment are visibly distinguished
PASS - International publication is blocked pending country configuration
PASS - Admin listing query returns affiliate URL for edit
9 checks passed.
PASS - Dedicated marketplace admin console exists
PASS - Console mounts existing admin market panel
PASS - Console uses the existing module asset
PASS - Page is excluded from search indexing
PASS - Console explains admin-only access
PASS - Panel keeps supplier list behind admin client
PASS - Server enforces authenticated member
PASS - Server enforces admin permission
PASS - Server disables caching for private admin data
9 checks passed.
PASS - Supplier endpoint requires login
PASS - Supplier endpoint checks admin permission
PASS - Supplier endpoint enforces CSRF
PASS - Supplier endpoint uses JSON size limit
PASS - Supplier codes are unique
PASS - Supplier codes are not updated by edit
PASS - Inactive supplier status retained
PASS - Supplier contact and location stored
PASS - Supplier identity is joined only in admin purchase listing
PASS - Purchase record linked to SkillNova order
PASS - Procurement only links product orders
PASS - Supplier listing must match ordered product
PASS - Purchase and order audit are transactional
PASS - Supplier order reference searchable
PASS - Multiple purchase records supported per order
PASS - Receipt path is represented only as private key metadata
PASS - Receipt physical path is not returned
PASS - Prepared statements used
PASS - Supplier purchase currency stored
19 checks passed.
PASS - Customer order list does not join supplier directory
PASS - Customer order list does not select supplier private fields
PASS - Customer order endpoint does not call supplier service
PASS - Public catalog service does not expose supplier contact or purchase data
PASS - Supplier data endpoint is separately admin-gated
PASS - Supplier endpoint responses are private and non-cacheable
6 checks passed.
PASS - Supplier panel is a separate admin workspace module
PASS - Panel explains admin-only supplier privacy
PASS - Supplier code and contact fields available
PASS - Business address and map URL fields available
PASS - Inactive suppliers remain selectable for history editing
PASS - Purchase record captures SkillNova order ID
PASS - Purchase record captures supplier reference and cost
PASS - Purchase record status workflow exposed
PASS - Supplier list and purchase search available
PASS - DOM text uses textContent rather than HTML injection
PASS - Client uses same-origin credentials
PASS - Client obtains and sends CSRF token
PASS - Client calls admin-gated supplier endpoint
13 checks passed.
PASS: standalone noindex admin console
PASS: console mounts supplier panel
PASS: uses PHP session auth client
PASS: uses supplier API client
PASS: admin API remains authority
PASS: logout calls server auth
PASS: panel cleanup on pagehide
PASS: no supplier UI exposed in public catalog
RESULT: 8 passed, 0 failed
PASS: receipt endpoint requires PHP session
PASS: receipt endpoint verifies admin server-side
PASS: upload requires CSRF token
PASS: only safe receipt MIME types accepted
PASS: receipt size capped at 10 MiB
PASS: storage root must be outside public document root
PASS: receipt directory uses restrictive permissions
PASS: stored file uses owner-only permissions
PASS: download verifies SHA-256 and MIME
PASS: receipt response never exposes physical storage key
PASS: replaced receipt is removed only after metadata commit
PASS: old receipt cleanup rejects malformed keys and symlinks
PASS: admin panel offers receipt upload and download
PASS: client uploads multipart with same-origin credentials
PASS: client rejects files larger than 10 MiB before upload
PASS: client rejects unsupported MIME types before upload
PASS: hosting setup guide warns private storage must be outside public_html
RESULT: 17 passed, 0 failed
PASS - supplier listing is explicitly published and supplier fulfilled
PASS - Bangladesh and BDT only
PASS - supplier confirmation required
PASS - no inventory reservation
PASS - customer identity is session-bound
PASS - CSRF is verified before action dispatch
PASS - request idempotency table exists
PASS - new status is additive
PASS - order audit recorded
PASS - request key hash mismatch rejected
PASS public service selects only published listings and active products
PASS public projection does not join or select supplier-private fields
PASS affiliate URL is nulled for supplier fulfillment
PASS endpoint is public GET-only
PASS endpoint validates pagination and uses configured MySQL
PASS: supplier resolution is limited to supplier-check orders
PASS: available supplier moves order to pending payment
PASS: unavailable supplier requires reason
PASS: unavailable order records cancellation reason
PASS: resolution is audited
PASS: endpoint supports CSRF-protected resolution action
PASS: client sends supplier resolution through admin endpoint
PASS: admin panel exposes both outcomes
Supplier order resolution checks: 8 passed
PASS: supplier availability confirmation is persisted only on available result
PASS: member list exposes only the boolean confirmation marker
PASS: schema change is additive and defaults existing orders to false
PASS: customer message requires supplier-confirmed marker and pending-payment status
PASS: customer-facing message does not disclose supplier data
5 supplier verification notice checks passed.
PASS - exports member payment panel
PASS - loads only member payment history
PASS - shows payment-disabled warning
PASS - does not render reviewer notes
PASS - does not expose raw transaction reference
PASS - supports safe teardown
PASS - auth client history method exists
PASS - has responsive-safe wrapping
PASS - dedicated history page exists
PASS - uses PHP session auth client
PASS - checks authenticated PHP session before mounting
PASS - mounts only member payment history panel
PASS - explains Firebase and PHP session separation
PASS - page is not indexed
PASS - does not inject payment panel into Firebase main page
PASS - history panel uses safe text rendering
PASS - history endpoint parses requested limit
PASS - history endpoint bounds limit to 1..50
PASS - history endpoint rejects malformed limit
PASS - history endpoint passes limit to member-owned service
PASS - Firebase Auth dependency remains tracked: createUserWithEmailAndPassword
PASS - Firebase Auth dependency remains tracked: signInWithEmailAndPassword
PASS - Firebase Auth dependency remains tracked: signInWithPopup
PASS - Firebase Auth dependency remains tracked: onAuthStateChanged
PASS - Firebase Auth dependency remains tracked: signOut
PASS - Firebase Auth dependency remains tracked: sendPasswordResetEmail
PASS - Firebase Auth dependency remains tracked: getIdTokenResult
PASS - Firestore operation remains tracked: getDoc
PASS - Firestore operation remains tracked: getDocs
PASS - Firestore operation remains tracked: setDoc
PASS - Firestore operation remains tracked: updateDoc
PASS - Firestore operation remains tracked: writeBatch
PASS - Firestore operation remains tracked: collection
PASS - Firestore operation remains tracked: query
PASS - Firestore operation remains tracked: where
PASS - Firestore operation remains tracked: orderBy
PASS - Firestore operation remains tracked: limit
PASS - Firestore operation remains tracked: startAfter
PASS - Firebase Storage resumable upload remains tracked
PASS - Firebase Storage reference remains tracked
PASS - PHP auth bridge is not prematurely imported into legacy page
PASS - Firebase SDK imports remain until all flows migrate
PASS - All 43 legacy callable declarations remain accounted for
PASS - New payment history page does not introduce Firebase SDK
24 checks, 0 failures
PASS: shared guard accepts the PDO connection and trusted member
PASS: guard queries the active member auth version
PASS: guard rejects missing or changed auth versions
PASS: guard destroys stale sessions
PASS: guard fails closed on database errors
RESULT: 5 passed, 0 failed
PASS: 29 protected routes enforce the live auth version after connecting to the database.
PASS: all bridge-required Account controls exist (13).
PASS: PHP bridge remains isolated; Firebase dependencies remain until cutover.
PASS: PHP profile update API exists, but legacy Profile Edit has not been switched.
PASS: Google server-side auth is not falsely represented as implemented.
PASS: PHP AuthController has no Google/OIDC token action; legacy Firebase Google sign-in remains.
PASS: PHP profile photo persistence and controlled URL contract are present.
PASS: legacy Profile Edit still uses Firebase profile save/storage; no premature cutover.
PASS: no Composer/vendor verifier dependency present in this source package.
PASS: legacy green token retained
PASS: legacy deep-green token retained
PASS: legacy cream token retained
PASS: legacy orange token retained
PASS: legacy sage token retained
PASS: legacy hero retained
PASS: legacy Products navigation retained
PASS: legacy Marketplace navigation retained
PASS: legacy AI Tools navigation retained
PASS: legacy Live Classes navigation retained
PASS: legacy Courses navigation retained
PASS: legacy Prayer Times navigation retained
PASS: legacy Account navigation retained
PASS: test accounts excluded from new database
PASS: design locked against unrelated redesign
PASS: external free hosting dependency removal documented
PASS: production approval gate documented
17 checks, 0 failures
PASS: legacy visual palette retained
PASS: legacy Firebase code not prematurely removed
PASS: profile three-document read documented
PASS: profile transaction and privacy parity documented
PASS: member directory pagination documented
PASS: safe local upload requirements documented
PASS: Google token verification gate documented
PASS: no premature cutover documented
8 checks, 0 failures
PASS: new file is stored before database pointer update
PASS: database replacement uses a transaction
PASS: member row is locked during replacement
PASS: failed transaction is rolled back
PASS: newly stored file is removed after database failure
PASS: old photo is deleted only after successful commit
RESULT: 6/6 passed
PASS - unique referral code per member
PASS - one attribution per referred member
PASS - both member foreign keys
PASS - self referral database check
PASS - no commission or wallet behavior documented
PASS - no production migration claimed
All 6 referral schema checks passed.
PASS - six-character code schema
PASS - migration fails before alter if shortened codes collide
PASS - blank optional referral field is normalized to no referral
PASS - owner referral-change audit table
PASS - audit captures old and new referrer and actor
PASS - referral lookup is parameterized and locked
PASS - new member gets generated code
PASS - signup attribution is inserted in same transaction
PASS - six-character input validation
PASS - frontend accepts optional referral code
PASS - no commission calculation in signup repository
All 11 referral signup checks passed.
PASS - URL ref parameter parsed with URLSearchParams
PASS - six-character allowlist enforced client-side
PASS - duplicate ref parameters rejected
PASS - direct visits retain optional manual code field
PASS - referral link visits hide manual code field
PASS - client helper explicitly defers authority to server
PASS - unit tests cover direct, valid, invalid, duplicate and unrelated params
PASS - documentation states frontend is not yet integrated
All 8 referral-link v325 static checks passed.
PASS: summary is scoped to the authenticated member ID
PASS: summary counts only that member referral attributions
PASS: six-character code format is validated
PASS: route requires an authenticated session
PASS: route checks current auth version
PASS: route is GET-only
PASS: route sends private no-store response
PASS: client validates response shape
Member referral summary v326: 8/8 passed.
PASS: owner role checked from database, not request data
PASS: active owner and target row locking
PASS: six-character referral code validation
PASS: self-referral is rejected
PASS: existing and direct-signup members are supported
PASS: first assignment or reassignment and audit share one transaction
PASS: first assignment records null previous referrer
PASS: reason is mandatory and bounded
PASS: endpoint requires CSRF and current auth version
PASS: endpoint only accepts POST JSON
PASS: endpoint does not accept role or owner claims from payload
All 11 owner referral management v327 static checks passed.
PASS: console page is noindex
PASS: page loads dedicated module
PASS: member id is required
PASS: six-character referral code field
PASS: reason is required and bounded
PASS: client uses same-origin credentials
PASS: client fetches CSRF token
PASS: client posts to protected owner endpoint
PASS: server enforces active owner role
PASS: server verifies CSRF independently
PASS: 10 owner referral console checks
PASS: lookup is restricted to active owner role
PASS: member search supports full name
PASS: WhatsApp lookup requires exact number
PASS: WhatsApp lookup normalizes common separators before exact match
PASS: WhatsApp lookup accepts only complete international format
PASS: Malaysia number without separators is accepted exactly
PASS: Malaysia number with spaces and hyphen normalizes to same value
PASS: Bangladesh full international number is accepted
PASS: number without country code is rejected
PASS: partial international number is rejected
PASS: partial local number is rejected
PASS: search result is bounded to ten
PASS: lookup returns current referrer details
PASS: history is limited and newest first
PASS: history exposes immutable audit reason
PASS: history joins readable previous and new referrer names
PASS: history identifies the acting owner by name
PASS: endpoint requires CSRF
PASS: endpoint requires current auth version
PASS: endpoint supports search and history actions
PASS: endpoint sends no-store private response
PASS: 21 owner referral lookup checks
No syntax errors detected in src/php_backend/tests/../src/Member/OwnerReferralLookupService.php
No syntax errors detected in src/php_backend/tests/../public/owner-referral-lookup.php
PASS: console provides member name and WhatsApp lookup
PASS: console requires explicit member selection
PASS: console displays current referrer preview
PASS: console exposes referral audit history control
PASS: lookup calls owner-only backend search action
PASS: history calls owner-only backend history action
PASS: lookup and history requests use CSRF token
PASS: dynamic member and history text uses safe text APIs
PASS: referral change requires selected lookup member
PASS: successful reassignment refreshes member preview
PASS: no external database or hosting cutover added
PASS: 11 owner referral console v330 checks
PASS: missing attribution is treated as first assignment
PASS: first assignment inserts attribution
PASS: existing attribution still updates
PASS: audit stores nullable previous referrer
PASS: first assignment and audit commit atomically
PASS: reason remains mandatory
PASS: owner role remains database-authorized
PASS: self referral remains blocked
PASS: no commission or wallet mutation added
All 9 owner referral first-assignment v331 checks passed.
PASS: history joins previous referrer name
PASS: history joins previous referral code
PASS: history joins new referrer name and code
PASS: history identifies acting owner by name
PASS: history retains reason and timestamp
PASS: history remains bounded and newest first
PASS: frontend displays readable previous referrer
PASS: frontend displays readable new referrer
PASS: frontend displays acting owner name
PASS: frontend inserts audit text without HTML interpretation
PASS: 10 readable referral history checks
PASS: lookup delegates to the shared phone normalizer
PASS: normalizer accepts Bangladesh local and explicit international formats
PASS: phone lookup remains exact and does not use partial matching
PASS: name search remains available
PASS: phone search remains bounded with ten results
PASS: formatted international phone normalizes to canonical value
PASS: plain international phone remains unchanged
PASS: Bangladesh local 11-digit mobile normalizes to +880 format
PASS: Bangladesh local number with separators normalizes
PASS: Bangladesh explicit country code is accepted
PASS: Bangladesh international number with domestic trunk zero is rejected
PASS: non-Bangladesh number without country prefix is not guessed
PASS: other country formatted international phone remains accepted
PASS: partial phone is rejected
PASS: letters in phone are rejected
PASS: UI explains Bangladesh local and international formats plus other-country code rule
PASS: 16 referral phone format checks (updated v340)
PASS: successful write is announced before preview refresh
PASS: preview refresh has its own isolated try block
PASS: refresh failure is explicitly described as refresh-only failure
PASS: missing refreshed member is not reported as failed mutation
PASS: mutation failure handler remains separate
PASS: successful mutation still clears submitted code and reason
PASS: preview refresh still uses owner-only lookup request
PASS: 7 owner referral success-refresh v334 checks
PASS - main legacy frontend remains uncutover
PASS - exactly 43 callable names remain inventoried
PASS - callable mapped in v335 residual report: bootstrapOwner
PASS - callable mapped in v335 residual report: setAdminRole
PASS - callable mapped in v335 residual report: listStaleAdminRoleChangeLocks
PASS - callable mapped in v335 residual report: reconcileAdminRoleChangeLock
PASS - callable mapped in v335 residual report: saveCatalogItem
PASS - callable mapped in v335 residual report: listAdminCatalogItems
PASS - callable mapped in v335 residual report: saveManagedContentItem
PASS - callable mapped in v335 residual report: listManagedContentItems
PASS - callable mapped in v335 residual report: setManagedContentVisibility
PASS - callable mapped in v335 residual report: deleteManagedContentItem
PASS - callable mapped in v335 residual report: createPendingOrder
PASS - callable mapped in v335 residual report: cancelPendingOrder
PASS - callable mapped in v335 residual report: getMyOrders
PASS - callable mapped in v335 residual report: listAdminOrders
PASS - callable mapped in v335 residual report: getCommissionPolicy
PASS - callable mapped in v335 residual report: setCommissionPolicy
PASS - callable mapped in v335 residual report: getMyReferralInfo
PASS - callable mapped in v335 residual report: attachSignupReferral
PASS - callable mapped in v335 residual report: getMyCourseAccess
PASS - callable mapped in v335 residual report: getOwnerPremiumCommunitySettings
PASS - callable mapped in v335 residual report: saveOwnerPremiumCommunitySettings
PASS - callable mapped in v335 residual report: getMyPremiumCommunityAccess
PASS - callable mapped in v335 residual report: searchPremiumAiTools
PASS - callable mapped in v335 residual report: listMyAvailableVideos
PASS - callable mapped in v335 residual report: getMyManagedVideoAccess
PASS - callable mapped in v335 residual report: grantCreatorVideoLicense
PASS - callable mapped in v335 residual report: revokeCreatorVideoLicense
PASS - callable mapped in v335 residual report: getMyCreatorVideoLicense
PASS - callable mapped in v335 residual report: getMyPremiumLiveClasses
PASS - callable mapped in v335 residual report: getPublicLiveClassSchedule
PASS - callable mapped in v335 residual report: getPublicVideos
PASS - callable mapped in v335 residual report: registerForLiveClass
PASS - callable mapped in v335 residual report: refreshMyPublicLearningProfile
PASS - callable mapped in v335 residual report: listCourseEntitlementsForAdmin
PASS - callable mapped in v335 residual report: updateCourseAccessExpiry
PASS - callable mapped in v335 residual report: setDepartmentCustomerRelationshipRevocation
PASS - callable mapped in v335 residual report: getOwnerNotifications
PASS - callable mapped in v335 residual report: listSecurityAuditEvents
PASS - callable mapped in v335 residual report: markOwnerNotificationHandled
PASS - callable mapped in v335 residual report: submitSupportMessage
PASS - callable mapped in v335 residual report: searchMembersForOwner
PASS - callable mapped in v335 residual report: indexNextMembersForOwner
PASS - callable mapped in v335 residual report: backfillPublicMemberDirectoryForOwner
PASS - profile privacy and projection gate documented
PASS - directory cursor and visibility gate documented
PASS - storage MIME and private access gate documented
PASS - no premature production-ready claim
49 checks, 0 failures
PASS: bridge imports referral URL parser
PASS: valid referral URL code is sent to registration
PASS: manual field hidden for referral link
PASS: invalid referral link blocks registration
PASS: direct registration supports optional manual code
PASS: URL helper requires exactly one ref parameter
PASS: URL helper validates six-character referral format
PASS: tests cover automatic referral application
PASS: tests cover direct manual referral code
PASS: tests cover invalid referral rejection
RESULT: 10/10 PASS
TAP version 13
# Subtest: initializes in login mode and toggles registration fields
ok 1 - initializes in login mode and toggles registration fields
  ---
  duration_ms: 1.496061
  type: 'test'
  ...
# Subtest: register sends E.164 WhatsApp and returns to login mode
ok 2 - register sends E.164 WhatsApp and returns to login mode
  ---
  duration_ms: 0.498406
  type: 'test'
  ...
# Subtest: blocks weak password before registration request
ok 3 - blocks weak password before registration request
  ---
  duration_ms: 0.262964
  type: 'test'
  ...
# Subtest: login calls authenticated callback with returned member
ok 4 - login calls authenticated callback with returned member
  ---
  duration_ms: 0.332248
  type: 'test'
  ...
# Subtest: forgot password requires an email and uses generic success response
ok 5 - forgot password requires an email and uses generic success response
  ---
  duration_ms: 0.30078
  type: 'test'
  ...
# Subtest: restores an existing PHP session through the session callback
ok 6 - restores an existing PHP session through the session callback
  ---
  duration_ms: 0.335813
  type: 'test'
  ...
# Subtest: logout button calls PHP logout and signed-out callback
ok 7 - logout button calls PHP logout and signed-out callback
  ---
  duration_ms: 0.25342
  type: 'test'
  ...
# Subtest: session restore reports unauthenticated without invoking callback
ok 8 - session restore reports unauthenticated without invoking callback
  ---
  duration_ms: 0.156104
  type: 'test'
  ...
# Subtest: shows resend verification for an unverified member and sends to entered email
ok 9 - shows resend verification for an unverified member and sends to entered email
  ---
  duration_ms: 1.323091
  type: 'test'
  ...
# Subtest: resend verification asks for an email before calling the API
ok 10 - resend verification asks for an email before calling the API
  ---
  duration_ms: 0.45464
  type: 'test'
  ...
# Subtest: forgot password ignores repeated taps while a request is pending
ok 11 - forgot password ignores repeated taps while a request is pending
  ---
  duration_ms: 0.245418
  type: 'test'
  ...
# Subtest: prevents login/register mode switching while an authentication request is pending
ok 12 - prevents login/register mode switching while an authentication request is pending
  ---
  duration_ms: 0.223825
  type: 'test'
  ...
# Subtest: automatically applies a valid referral link and hides manual code input
ok 13 - automatically applies a valid referral link and hides manual code input
  ---
  duration_ms: 0.396123
  type: 'test'
  ...
# Subtest: direct registration keeps optional manual referral code
ok 14 - direct registration keeps optional manual referral code
  ---
  duration_ms: 0.172919
  type: 'test'
  ...
# Subtest: invalid referral link blocks registration before API request
ok 15 - invalid referral link blocks registration before API request
  ---
  duration_ms: 0.188382
  type: 'test'
  ...
1..15
# tests 15
# suites 0
# pass 15
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 78.528988
PASS: valid 11-digit Bangladesh local mobile is accepted
PASS: valid 11-digit Bangladesh local mobile with separators is accepted
PASS: valid Bangladesh international number is accepted
PASS: ten-digit illustrative number is rejected as incomplete
PASS: eleven-digit number with invalid Bangladesh prefix is rejected
PASS: eleven-digit Bangladesh number with invalid prefix 010 is rejected
PASS: partial 019 prefix is rejected
PASS: Malaysia local number without country code is rejected
PASS: Malaysia international number with separators is accepted
PASS: 9 Bangladesh phone example checks (v341)
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/AUTH-FRONTEND-INTEGRATION-AUDIT-v294-BN.md
FILE SIZE: 2676 bytes
CONTENT ENCODING: UTF-8
# SkillNova — Frontend Auth Integration Audit (v294)

**Status: audit only; not approved for hosting upload.** The live/legacy `index.html` has not been switched from Firebase to PHP.

## Verified findings

1. The PHP Account bridge (`assets/account-auth-bridge.js`) expects these controls: `authForm`, `email`, `password`, `submitBtn`, `switchBtn`, `nameWrap`, `phoneWrap`, `fullName`, `phoneCountry`, `whatsappNumber`, and `forgotPasswordBtn`. All are present in the current `index.html`; `logoutBtn` is also present. The optional resend-verification control is not required for bridge construction.
2. The bridge is intentionally not imported by `index.html`. The main page still imports Firebase App/Auth/Firestore/Functions/Storage SDK modules and still has placeholder Firebase configuration. This is correct for now: replacing Firebase prematurely would break existing flows.
3. The current Account page's Profile Edit flow still saves through the legacy Firebase/Firestore path (`saveAccountProfile`), not `authClient.updateProfile` / PHP `update-profile`.
4. The PHP bridge/client currently expose email/password register and login, forgot/reset password, email verification, logout, profile reads/updates, and selected member APIs.
5. The current PHP auth controller does not implement Google sign-in / server-side Google ID-token validation. Therefore Google login cannot safely be switched to PHP yet.
6. Registration deliberately does not create a logged-in session; the bridge returns the user to Login. This behavior is explicit in the PHP controller and bridge.

## Required before frontend cutover

- Implement and test server-side Google ID-token verification (signature, issuer, audience, expiry, nonce/state; never link accounts by email alone), or explicitly approve removing Google login from the new site.
- Replace Profile Edit's Firebase save/read/photo handling with PHP profile endpoints and a safe server-side image upload flow; preserve public/private profile rules.
- Wire Account overview, session restoration, login, registration, logout, reset and verification to the PHP client in one controlled frontend integration.
- Reconcile all 43 legacy callable features and their permission/data/side-effect parity before removing Firebase Functions/Firestore/Storage dependencies.
- Test against real MySQL and cPanel; local static/unit tests are not production integration tests.

## Safety boundary

No Firebase data, accounts, credentials, or old user profiles are imported. No live Firebase project, hosting account, cPanel, or database was changed. Keep Firebase in place until the migration checklist is approved and parity is demonstrated.
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v346-RESULTS-BN.txt
FILE SIZE: 1486 bytes
CONTENT ENCODING: UTF-8
SkillNova v346 — সদস্য পেমেন্ট ইতিহাসে যাওয়ার শর্টকাট

কাজ:
- PHP সদস্য কোর্স/অ্যাকাউন্ট পেজে “আমার পেমেন্টের ইতিহাস” অংশ যোগ করা হয়েছে।
- লিংকটি বিদ্যমান আলাদা member-payment-history.html পেজে যায়।
- স্পষ্ট করা হয়েছে: এটি শুধু আগে জমা দেওয়া পেমেন্টের অবস্থা দেখায়; নতুন পেমেন্ট/টাকা পাঠানোর সুবিধা চালু নয়।
- বিদ্যমান PHP session authentication, noindex এবং payment-history endpoint অপরিবর্তিত।

পরীক্ষা:
- নতুন static checks: 8টি
- পূর্ণ test suite এবং ZIP integrity আলাদাভাবে যাচাই করতে হবে।

সীমাবদ্ধতা:
- মূল index.html এখনো Firebase নির্ভর।
- বাস্তব HostingSubidha MySQL/PDO ও Android browser E2E পরীক্ষা হয়নি।
- কোনো live upload বা production পরিবর্তন হয়নি।
- এই ZIP কাজের/পরীক্ষামূলক; লাইভ আপলোডের জন্য অনুমোদিত নয়।
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v321-RESULTS-BN.txt
FILE SIZE: 2055 bytes
CONTENT ENCODING: UTF-8
SkillNova v321 — Member Payment History Pagination Gate

এই সংস্করণে Payment History API-র একটি বাস্তব contract gap ঠিক করা হয়েছে:
- GET /member-payment-submissions.php?limit=N এখন requested limit গ্রহণ করে।
- limit না থাকলে default 30; বৈধ পরিসর 1–50 পূর্ণসংখ্যা।
- ভুল/সীমার বাইরে limit-এ HTTP 422 ফেরত দেয়।
- বৈধ limit authenticated member ID-সহ memberHistory service-এ পাঠানো হয়।
- Service-এর নিজস্ব 1–50 clamp অক্ষত আছে।
- Member history-তে transaction reference, reviewer note বা অন্য সদস্যের তথ্য প্রকাশ করা হয় না।

নিরাপত্তা/অর্থের সীমা:
- এটি payment reference submission history; payment settlement বা wallet balance নয়।
- কোনো payment gateway/manual payment configuration চালু করা হয়নি।
- কোনো payment approve, wallet credit বা withdrawal করা হয়নি।
- কোনো live DB migration, hosting, DNS, Firebase বা Google OAuth পরিবর্তন হয়নি।

পরীক্ষা:
- সম্পূর্ণ tests/run_all_tests.sh: exit code 0.
- PHP static/assertion checks: 898 PASS, 0 FAIL.
- Node test runner: 106 PASS, 0 FAIL.
- PHP syntax: 73 files, all passed.
- ZIP integrity: package তৈরির পর যাচাই করা হবে।

সীমাবদ্ধতা:
- বাস্তব MySQL/PDO integration, browser session E2E, SMTP, Google OAuth এবং HostingSubidha live test এই পরিবেশে হয়নি।
- Main index.html এখনও Firebase frontend flow ব্যবহার করে; PHP auth bridge cutover করা হয়নি।
- এটি work/review snapshot, production release নয়।

STATUS: WORK IN PROGRESS — NOT FOR UPLOAD.
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v314-RESULTS-BN.txt
FILE SIZE: 1393 bytes
CONTENT ENCODING: UTF-8
SkillNova v314 — Session Identity Validation Gate

এই সংস্করণে SessionSecurity-এর trusted identity validation শক্ত করা হয়েছে:
- Session establish করার সময় email format FILTER_VALIDATE_EMAIL দিয়ে যাচাই হয়।
- Email-এর সর্বোচ্চ দৈর্ঘ্য 254 byte রাখা হয়েছে।
- Stored session identity পুনরায় যাচাই করার সময় email format ও length যাচাই হয়।
- Stored full_name string এবং email_verified boolean কি না যাচাই হয়।
- Invalid stored identity হলে session fail-closed পদ্ধতিতে বাতিল হয়।

পরীক্ষা:
- Full PHP test runner: PASS
- PHP syntax lint: 182 files, PASS
- JavaScript syntax check: PASS (42 files in source tree)
- ZIP integrity: verified after packaging

সীমাবদ্ধতা:
এগুলো source/static/local tests। Real MySQL/PDO integration, Google OAuth end-to-end, SMTP delivery, Android browser end-to-end এবং HostingSubidha production validation এখনো করা হয়নি।

গুরুত্বপূর্ণ: NOT FOR UPLOAD. এটি production release ZIP নয়। Firebase, DNS, hosting বা live database-এ কোনো পরিবর্তন করা হয়নি।
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/V342_WORK_NOTES_BN.md
FILE SIZE: 2309 bytes
CONTENT ENCODING: UTF-8
# SkillNova v342 — কাজের নোট (লাইভে আপলোডের জন্য নয়)

## এই সংস্করণে
- সদস্যের কোর্স পৃষ্ঠায় প্রোফাইল ছবির প্রিভিউ, আপলোড ও মুছে ফেলার নিয়ন্ত্রণ যুক্ত হয়েছে।
- JPG, PNG ও WebP ফাইল ইনপুটে অনুমোদিত; সর্বোচ্চ ৫ MB সীমা UI-তে দেখানো হয়েছে।
- বিদ্যমান PHP photo endpoint-এর CSRF/session ও private-storage যাচাইয়ের ওপর নির্ভর করে।
- লগআউটে ছবির প্রিভিউ রিসেট হয়; পুরোনো অ্যাকাউন্টের দেরিতে আসা প্রতিক্রিয়া UI বদলাতে পারে না।
- ১১টি নতুন static regression check যোগ করা হয়েছে।

## এই সংস্করণে চালানো পরীক্ষা
- `php src/php_backend/tests/member_profile_photo_ui_v342_static_test.php` — ১১/১১ সফল
- `node --check src/public_html/assets/member-learning-page.js` — সফল
- `node --test src/php_backend/tests/js/auth-client.test.mjs` — ২৭/২৭ সফল
- `bash src/php_backend/tests/run_all_tests.sh` — সফল (exit code 0); এতে v342-এর ১১টি check-ও অন্তর্ভুক্ত।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- এটি সম্পূর্ণ Firebase-to-PHP migration নয়। মূল `index.html`-এর legacy Firebase auth/data callsite এখনো migration gate-এ রয়েছে।
- বাস্তব MySQL/PDO, Google OAuth token verification, SMTP, HostingSubidha cPanel এবং browser end-to-end পরীক্ষা এই সংস্করণে করা হয়নি।
- কোনো live hosting, DNS, production database বা Firebase setting পরিবর্তন করা হয়নি।
- এই ZIP পর্যালোচনা ও পরবর্তী কাজের জন্য; লাইভ cPanel-এ আপলোড করা যাবে না।
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/MAIN-FRONTEND-FIREBASE-RESIDUAL-CALLSITES-v335-BN.md
FILE SIZE: 4659 bytes
CONTENT ENCODING: UTF-8
# SkillNova v335 — Main Frontend Firebase Residual Call-site Map

**অবস্থা: Audit-only; কোনো frontend cutover বা production পরিবর্তন হয়নি।**

এই রিপোর্ট মূল `src/public_html/index.html`-এর বর্তমান Firebase call-site-গুলোকে লাইন নম্বরসহ চিহ্নিত করে। PHP API থাকলেই সংশ্লিষ্ট UI migrated ধরা হয়নি।

## Auth

- Line 173: `createUserWithEmailAndPassword, getIdTokenResult, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut`
- Line 1013: `sendPasswordResetEmail`
- Line 1034: `getIdTokenResult`
- Line 1088: `signOut`
- Line 1367: `createUserWithEmailAndPassword`
- Line 1372: `signInWithEmailAndPassword`
- Line 1377: `signOut`
- Line 1388: `signInWithPopup`
- Line 1391: `signOut`
- Line 1398: `signOut`
- Line 1404: `onAuthStateChanged`

Call-site lines: **11**.

## Firestore reads

- Line 282: `getDoc`
- Line 340: `getDocs`
- Line 752: `getDocs`
- Line 765: `getDoc`

Call-site lines: **4**.

## Firestore writes

- Line 288: `writeBatch`
- Line 298: `writeBatch`

Call-site lines: **2**.

## Firestore query construction

- Line 339: `collection, query, where`
- Line 751: `limit, orderBy, startAfter, where`
- Line 752: `collection, query`

Call-site lines: **3**.

## Storage uploads

- Line 490: `uploadBytesResumable`

Call-site lines: **1**.

## Callable declarations

- `bootstrapOwner` — line 183
- `setAdminRole` — line 184
- `listStaleAdminRoleChangeLocks` — line 185
- `reconcileAdminRoleChangeLock` — line 186
- `saveCatalogItem` — line 187
- `listAdminCatalogItems` — line 188
- `saveManagedContentItem` — line 189
- `listManagedContentItems` — line 190
- `setManagedContentVisibility` — line 191
- `deleteManagedContentItem` — line 192
- `createPendingOrder` — line 194
- `cancelPendingOrder` — line 195
- `getMyOrders` — line 196
- `listAdminOrders` — line 197
- `getCommissionPolicy` — line 198
- `setCommissionPolicy` — line 199
- `getMyReferralInfo` — line 200
- `attachSignupReferral` — line 201
- `getMyCourseAccess` — line 202
- `getOwnerPremiumCommunitySettings` — line 203
- `saveOwnerPremiumCommunitySettings` — line 204
- `getMyPremiumCommunityAccess` — line 205
- `searchPremiumAiTools` — line 206
- `listMyAvailableVideos` — line 207
- `getMyManagedVideoAccess` — line 208
- `grantCreatorVideoLicense` — line 209
- `revokeCreatorVideoLicense` — line 210
- `getMyCreatorVideoLicense` — line 211
- `getMyPremiumLiveClasses` — line 212
- `getPublicLiveClassSchedule` — line 213
- `getPublicVideos` — line 214
- `registerForLiveClass` — line 215
- `refreshMyPublicLearningProfile` — line 216
- `listCourseEntitlementsForAdmin` — line 217
- `updateCourseAccessExpiry` — line 218
- `setDepartmentCustomerRelationshipRevocation` — line 219
- `getOwnerNotifications` — line 220
- `listSecurityAuditEvents` — line 221
- `markOwnerNotificationHandled` — line 222
- `submitSupportMessage` — line 223
- `searchMembersForOwner` — line 224
- `indexNextMembersForOwner` — line 225
- `backfillPublicMemberDirectoryForOwner` — line 226

Unique callable declarations: **43**.

## সিদ্ধান্ত ও পরবর্তী ক্রম

- Auth migration একসঙ্গে করতে হবে: session restore, register/login/logout, reset/verification, Google identity validation এবং race-safe UI state।
- Profile migration একসঙ্গে করতে হবে: private/public projection, profile photo upload/delete, visibility এবং learning-profile refresh।
- Public member directory migration-এ cursor pagination, profile visibility, photo URL safety এবং detail view-এর parity নিশ্চিত করতে হবে।
- Product/course catalog ও admin callable-গুলো আলাদা permission/side-effect review ছাড়া switch করা যাবে না।
- Storage upload-এর বিকল্পে MIME sniffing, size limits, private storage এবং authorization বাধ্যতামূলক।
- সব Firebase dependency অপসারণের আগে এই তালিকার প্রতিটি call-site-এর PHP replacement, UI wiring ও regression test সম্পন্ন হতে হবে।

**Release gate:** বাস্তব MySQL, Google OAuth, SMTP, browser E2E এবং HostingSubidha পরীক্ষা না হওয়া পর্যন্ত এই archive production-ready নয়।
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v344-RESULTS-BN.txt
FILE SIZE: 2007 bytes
CONTENT ENCODING: UTF-8
SkillNova v344 — ফলাফল

নতুন কাজ:
- আলাদা PHP সদস্য-পৃষ্ঠায় ব্যক্তিগত Referral Link এবং referral signup count দেখানোর অংশ যোগ হয়েছে।
- ৬ অক্ষরের referral code যাচাই না হলে লিংক তৈরি হয় না।
- লিংকটি skilnova.com-এর Account route-এ ref query parameter দিয়ে যায়; server registration-এর সময় আবার code যাচাই করবে।
- Copy button Clipboard API ব্যবহার করে; তা না চললে লিংক নির্বাচন করে হাতে কপি করার ব্যবস্থা আছে।
- Logout/account switch হলে পুরোনো referral তথ্য মুছে যায় এবং pending response বাতিল হয়।
- স্পষ্টভাবে বলা আছে: শুধু signup হলে commission/earnings/wallet credit তৈরি হয় না।

পরীক্ষা:
- v344 referral UI static checks: 13/13 PASS
- v343 account parity checks: 9/9 PASS
- v342 profile photo UI checks: 11/11 PASS
- v341 phone lookup checks: 9/9 PASS
- সম্পূর্ণ PHP/backend/frontend test suite: exit code 0
- Node syntax check: successful
- ZIP archive integrity: যাচাই করা হবে প্যাকেজ তৈরির পর।

সীমাবদ্ধতা:
- এই referral UI আলাদা PHP member-learning page-এ; মূল index.html-এর Firebase dashboard এখনো বদলানো হয়নি।
- বাস্তব MySQL/PDO, Google OAuth, SMTP, browser E2E ও HostingSubidha integration পরীক্ষা হয়নি।
- কোনো live hosting, DNS, database বা Firebase setting পরিবর্তন করা হয়নি।
- ZIPটি review/work-in-progress; cPanel-এ upload করা যাবে না।
====================================================================================================

====================================================================================================
FILE PATH: skillnova_v368/SKILNOVA-v340-FULL-TEST-LOG.txt
FILE SIZE: 95969 bytes
CONTENT ENCODING: UTF-8
PASS: email normalized
PASS: email rejects malformed input
PASS: email rejects oversized input
PASS: password accepts adequate value
PASS: password rejects short value
PASS: password rejects letters only
PASS: password rejects non-string
PASS: name whitespace normalized
PASS: name rejects too short
PASS: name rejects non-string
PASS: WhatsApp E.164 accepted
PASS: WhatsApp rejects missing country prefix
PASS: WhatsApp rejects too long
PASS: client role field rejected
PASS: client member id rejected
PASS: ordinary registration fields accepted
RESULT: 16 passed, 0 failed
PASS: register creates member with hashed password and normalized email
PASS: registration accepts a normalized six-character referral code
PASS: registration treats an empty optional referral field as no referral
PASS: registration rejects malformed referral codes
PASS: unverified account can sign in and is marked unverified
PASS: verified account sign in is marked verified
PASS: session version check detects password-reset revocation
PASS: wrong password fails with generic message and records attempt
PASS: unknown email fails without disclosing account existence
PASS: registration rejects client-supplied admin role
PASS: registration rejects duplicate email through repository
PASS: successful logins do not consume the failed-attempt limit
PASS: rate limiter blocks after ten recent attempts
RESULT: 13 passed, 0 failed
PASS: browser full_name maps to service name
PASS: browser whatsapp_e164 maps to service whatsapp
PASS: original input remains subject to privileged-field policy
3 registration contract checks; 3 passed, 0 failed.
PASS: creates a CSRF token
PASS: accepts matching CSRF token
PASS: rejects missing and incorrect CSRF token
PASS: establishes only an active trusted member
PASS: rejects malformed email when establishing a session
PASS: rejects malformed email in a stored session
PASS: rejects malformed stored profile field types
PASS: rejects a session without an account auth version
PASS: rejects a non-active account session
PASS: rejects a malformed stored member identity
PASS: rejects a session missing its auth version
PASS: expires an idle authenticated session
PASS: rejects a future activity timestamp instead of extending the session
PASS: rejects activity timestamps earlier than session creation
RESULT: 14 passed, 0 failed
PASS: future creation timestamp rejected
PASS: future activity timestamp rejected
PASS: activity cannot predate session creation
PASS: email validated when establishing session
PASS: email length bounded
PASS: stored full name type validated
PASS: stored email verification type validated
PASS eligible account receives reset message
PASS reset URL uses HTTPS
PASS unknown account does not send email
PASS valid token updates password hash
PASS successful reset revokes all other outstanding reset links
PASS used token cannot be reused
PASS malformed token rejected
RESULT: 7 passed, 0 failed
PASS: reset revocation is in the password update transaction
PASS: all unused tokens for the member are revoked
PASS: token revocation is scoped to the authenticated reset member id
PASS: password reset increments account auth version
PASS: auth version update occurs in password reset transaction
PASS: session stores auth version
PASS: session refuses missing auth version instead of defaulting to zero
PASS: authentication refuses missing account auth version
PASS: auth service checks current database version
PASS: authenticated controller routes validate session version
PASS: database migration adds auth version
RESULT: 8 passed, 0 failed
PASS new member receives verification email
PASS verification link uses HTTPS
PASS verification token has 256-bit random hex representation
PASS valid token verifies member
PASS verification token cannot be reused
PASS malformed verification token rejected
PASS member can request a replacement verification email
PASS resend rate limit stops after three emails per hour
PASS verified member does not receive redundant verification email
RESULT: 9 passed, 0 failed
PASS: member profile service (12 assertions)
PASS: profile route starts session before member lookup (1 assertion)
PASS: profile requests have a generation counter
PASS: logout invalidates pending profile requests
PASS: profile load ignores stale responses
PASS: profile save is bound to the initiating member
PASS: profile save does not update the signed-out UI
PASS: profile controls are only re-enabled for the current session
PASS: profile async logout privacy (6 assertions)
PASS: directory pagination trusts the API has_more flag
PASS: directory pagination no longer guesses from a full page
PASS: next button is disabled when the API says there is no next page
PASS: member directory pagination (3 assertions)
PASS: public detail GET route is dispatched
PASS: profile ID is validated as positive integer
PASS: service exposes public-only lookup
PASS: repository filters active opted-in profiles
PASS: public projection excludes email and WhatsApp
PASS: browser client validates and requests numeric member ID
6 checks, 0 failures.
PASS - GD processing required before accepting photos
PASS - Only JPG PNG and WebP source MIME types accepted
PASS - Upload size capped at five megabytes
PASS - Image dimensions and pixel count bounded
PASS - Image is decoded and re-encoded as JPEG
PASS - Opaque random storage key returned
PASS - Private storage outside document root enforced
PASS - Temporary file cleanup and restrictive permissions
PASS - No filesystem path returned to browser
RESULT: 9/9 passed
PASS: upload requires authenticated current session
PASS: upload requires CSRF token
PASS: private storage service is used
PASS: photo keys are constrained
PASS: private profile photo access is hidden
PASS: database migration stores opaque key
PASS: directory and public profile expose controlled URL
PASS: client uploads multipart with CSRF
PASS: no filesystem path is returned
PASS: photo deletion requires a validated explicit action
PASS: photo deletion clears only the signed-in member key
PASS: photo deletion removes only a validated old key
PASS: client exposes CSRF-protected photo removal
RESULT: 13/13 passed
PASS: account endpoint requires an authenticated session
PASS: account endpoint returns safe member identity fields
PASS: email verification remains optional for login
PASS: unverified account receives a later-verification reminder
PASS: account endpoint includes own profile projection
RESULT: 5 checks, 0 failed
PASS: account overview GET route is registered.
PASS: legacy Firebase auth observer still owns session lifecycle
PASS: legacy Account form still binds its own submit handler
PASS: legacy Profile Edit still writes through Firebase helper
PASS: PHP bridge remains isolated from production page
PASS: PHP auth client exposes profile update method
PASS: PHP auth client exposes session restoration method
PASS: bridge has explicit cleanup for form listeners
PASS: bridge does not silently auto-import itself
PASS: premature Account cutover remains blocked until duplicate Firebase handlers and Profile Edit parity are resolved.
PASS: GET me is routed through AuthController and checks the live auth version.
PASS: root auth route maps to backend public endpoint
PASS: backend implementation paths are denied by root rewrite
PASS: direct public implementation URLs are denied while internal root routes remain available
PASS: backend directory denies direct web access
PASS: public endpoint directory explicitly allows endpoint access
PASS: auth endpoint exists
PASS: member order endpoint exists
PASS: admin order endpoint exists
PASS: admin product endpoint exists
PASS: reset page exists
PASS: verification page exists
PASS: support message endpoint exists
PASS: admin support endpoint exists
PASS: member support conversation endpoint exists
PASS: owner support permission endpoint exists
PASS: public course catalog endpoint exists
PASS: admin course catalog endpoint exists
PASS: member course list endpoint exists
PASS: owner course access endpoint exists
PASS: member single-course access check endpoint exists
PASS: owner course video management endpoint exists
PASS: owner video permission endpoint exists
PASS: creator license member and owner endpoints have root routes
PASS: creator license endpoints exist
PASS: creator video delivery endpoints exist
PASS: private course video delivery endpoint exists
PASS: private course video delivery has stable root route
PASS: all course endpoints have stable root routes
PASS: verification emails use public root route
PASS: password reset emails use public root route
PASS: verification email avoids blocked implementation path
PASS: password reset email avoids blocked implementation path
32 deployment routing checks; 0 failed.
PASS - Firebase App SDK remains explicitly tracked
PASS - Firebase Auth SDK remains explicitly tracked
PASS - Firebase Firestore SDK remains explicitly tracked
PASS - Firebase Functions SDK remains explicitly tracked
PASS - Firebase Storage SDK remains explicitly tracked
PASS - 43 callable endpoints are inventoried
PASS - callable inventory: bootstrapOwner
PASS - callable inventory: setAdminRole
PASS - callable inventory: listStaleAdminRoleChangeLocks
PASS - callable inventory: reconcileAdminRoleChangeLock
PASS - callable inventory: saveCatalogItem
PASS - callable inventory: listAdminCatalogItems
PASS - callable inventory: saveManagedContentItem
PASS - callable inventory: listManagedContentItems
PASS - callable inventory: setManagedContentVisibility
PASS - callable inventory: deleteManagedContentItem
PASS - callable inventory: createPendingOrder
PASS - callable inventory: cancelPendingOrder
PASS - callable inventory: getMyOrders
PASS - callable inventory: listAdminOrders
PASS - callable inventory: getCommissionPolicy
PASS - callable inventory: setCommissionPolicy
PASS - callable inventory: getMyReferralInfo
PASS - callable inventory: attachSignupReferral
PASS - callable inventory: getMyCourseAccess
PASS - callable inventory: getOwnerPremiumCommunitySettings
PASS - callable inventory: saveOwnerPremiumCommunitySettings
PASS - callable inventory: getMyPremiumCommunityAccess
PASS - callable inventory: searchPremiumAiTools
PASS - callable inventory: listMyAvailableVideos
PASS - callable inventory: getMyManagedVideoAccess
PASS - callable inventory: grantCreatorVideoLicense
PASS - callable inventory: revokeCreatorVideoLicense
PASS - callable inventory: getMyCreatorVideoLicense
PASS - callable inventory: getMyPremiumLiveClasses
PASS - callable inventory: getPublicLiveClassSchedule
PASS - callable inventory: getPublicVideos
PASS - callable inventory: registerForLiveClass
PASS - callable inventory: refreshMyPublicLearningProfile
PASS - callable inventory: listCourseEntitlementsForAdmin
PASS - callable inventory: updateCourseAccessExpiry
PASS - callable inventory: setDepartmentCustomerRelationshipRevocation
PASS - callable inventory: getOwnerNotifications
PASS - callable inventory: listSecurityAuditEvents
PASS - callable inventory: markOwnerNotificationHandled
PASS - callable inventory: submitSupportMessage
PASS - callable inventory: searchMembersForOwner
PASS - callable inventory: indexNextMembersForOwner
PASS - callable inventory: backfillPublicMemberDirectoryForOwner
PASS - migration is not falsely marked complete
PASS - PHP plus MySQL remains target
51 checks, 0 failures
PASS: source still contains callable declarations
PASS: crosswalk explicitly warns parity is unproven
PASS: order creation is not falsely marked complete
PASS: stock reservation safety is documented
PASS: referral ledger safety is documented
PASS: Firebase SDK removal remains gated by migration
PASS: live hosting tests are explicitly excluded
PASS: exactly 43 legacy callable names remain tracked
8 checks; 0 failed.
PASS: support endpoint exists
PASS: support message table is member-linked
PASS: support rate limit is stored per member
PASS: message length is bounded to 10–2000 characters
PASS: service normalizes whitespace
PASS: one-minute rate limit is enforced
PASS: daily five-message limit is enforced
PASS: member identity is read from active server-side account
PASS: database transaction rolls back on failure
PASS: endpoint requires signed-in session
PASS: endpoint verifies CSRF
PASS: endpoint bounds request body to 16KB
PASS: rate-limit row is locked during transaction
PASS: client posts to support endpoint
PASS: root route maps support endpoint to protected implementation
15 support-message checks; 0 failed.
PASS: server-side per-admin support permission required
PASS: support inbox uses bounded pagination
PASS: only approved support states accepted
PASS: status change locks message row
PASS: status event is written transactionally
PASS: internal note length bounded
PASS: endpoint requires session
PASS: endpoint enforces csrf for changes
PASS: endpoint returns no-store headers
PASS: root route is configured
PASS: event table has foreign keys and indexes
Admin support inbox static checks: 11/11 passed.
PASS: view permission is independent
PASS: reply permission is independent
PASS: reply access also requires view access
PASS: owner retains view access
PASS: owner retains reply access
PASS: inbox endpoint checks view permission
PASS: write endpoint checks reply permission
PASS: migration defaults permissions to denied
PASS: migration preserves existing admin access
Admin support permissions static checks: 9/9 passed.
PASS: admin replies require explicit reply permission
PASS: reply text is length validated
PASS: reply is stored with actor identity and role
PASS: admin endpoint has a distinct reply action
PASS: member endpoint requires an authenticated session
PASS: member endpoint scopes conversations to current member
PASS: member endpoint returns replies without actor member IDs
PASS: reply table references existing support message and actor
PASS: member support endpoint has stable root route
Support conversation reply checks: 9/9
PASS: member panel reads only member conversation API
PASS: member panel submits through support client
PASS: member panel offers an explicit refresh control
PASS: member panel renders message content as text
PASS: member panel avoids HTML injection sinks
PASS: admin panel obtains permission flag
PASS: admin panel offers an explicit inbox refresh control
PASS: admin inbox loads prior replies
PASS: admin reply controls are permission gated
PASS: admin message content rendered as text
PASS: admin panel avoids HTML injection sinks
PASS: admin GET response exposes reply capability
PASS: admin panel displays internal notes separately from member replies
PASS: admin panel saves internal notes independently of status changes
PASS: internal note action is separate from status action
PASS: admin service fetches internal notes only for admin inbox
PASS: member endpoint does not return internal admin notes
PASS: admin writes still require server-side permission
Support panels static checks: 18/18
PASS: owner-only permission listing
PASS: owner-only permission update
PASS: reply requires view permission
PASS: owner cannot edit own row
PASS: permission writes use transaction and row lock
PASS: endpoint requires CSRF for writes
PASS: endpoint validates boolean permission values
PASS: stable root route exists
PASS: owner panel uses textContent-safe DOM helper
PASS: owner panel supports independent permissions
Owner support permission checks: 10/10
PASS: member conversations are filtered by authenticated member id
PASS: member endpoint is read-only
PASS: member endpoint never queries admin event notes
PASS: member endpoint never selects admin actor member ids
PASS: member replies are loaded only for owned message ids
PASS: admin inbox checks view permission before returning messages
PASS: admin writes check reply permission before dispatching actions
PASS: admin note action requires CSRF token
PASS: owner permission listing is guarded by owner assertion
PASS: owner permission endpoint routes GET through owner-only service
PASS: permission grant rejects reply without view
PASS: permission updates lock target admin row
PASS: all private endpoints disable caching
Support privacy and permission boundary checks: 13/13
No syntax errors detected in /mnt/data/work_v336/skillnova_v335/skilSkillNova v376 — কাজের ফলাফল

এই সংস্করণে ReferralCommissionCreditSummaryService-এর জন্য বাস্তব PHP ইউনিট-স্টাইল পরীক্ষা যোগ করা হয়েছে। ডেটাবেস সংযোগ ছাড়াই নিয়ন্ত্রিত PDO/PDOStatement ডাবল ব্যবহার করে সার্ভিসের আচরণ যাচাই করা হয়েছে।

যাচাই:
- BDT ও MYR কমিশন-ক্রেডিট আলাদা অঙ্কে ফেরত দেয়: সফল
- SQL-এ সদস্য ID parameter binding এবং member scope আছে: সফল
- কোনো currency row না থাকলে দুই মুদ্রার জন্য আলাদা 0.00 দেয়: সফল
- অবৈধ member ID হলে query চালানোর আগেই প্রত্যাখ্যান করে: সফল
- অজানা currency, ভুল decimal format এবং ঋণাত্মক amount প্রত্যাখ্যান করে: সফল
- নতুন v376 পরীক্ষা: 9/9 সফল
- সম্পূর্ণ PHP test suite: 156টি test file, 0 failed
- PHP syntax lint: 243টি PHP file, 0 syntax error
- ZIP integrity: তৈরি করার পর যাচাই করা হয়েছে

সীমাবদ্ধতা:
এটি fake PDO দিয়ে service-level পরীক্ষা; বাস্তব MySQL server, migration execution, browser UI, live cPanel বা production website পরীক্ষা নয়। কোনো live database/hosting পরিবর্তন করা হয়নি। এই ZIP-টি NOT FOR UPLOAD — সরাসরি production-এ আপলোড করবেন না।
