import express from 'express';
import { insert_bank } from './banks/insert_bank';
import { update_bank } from './banks/update_bank';
import { delete_bank } from './banks/delete_bank';
import { deactivate_bank } from './banks/deactivate_bank';
import { reactivate_bank } from './banks/reactivate_bank';
import { admins } from './admins/admins';
import { insert_admin } from './admins/insert_admin';
import { delete_admin } from './admins/delete_admin';
import { get_licences } from '../api/get_licences';
import { licenceAssign } from '../helpers/licence_assign';
import { licenceSummary } from '../helpers/licence-summary';
import { inviteRateLimiter, sendAdminInviteAuthenticated } from '../login/get_admin_invite';
import { resend_bank_setup_email } from './banks/resend_bank_setup_email';
import { hasResellerOwnership } from './helpers/securityChecks';
import { extract_database } from '../api/extract_database';
import { extract_emails_for_duplicate_passwords } from '../api/extract_emails_for_duplicate_passwords';
import { extract_emails_for_weak_passwords } from '../api/extract_emails_for_weak_passwords';
import { extract_emails_for_medium_passwords } from '../api/extract_emails_for_medium_passwords';
import { extract_emails_for_shared_device } from '../api/extract_emails_for_shared_device';
import { extract_emails_for_long_unused } from '../api/extract_emails_for_long_unused';
import { extract_emails_msi_install } from '../api/extract_emails_msi_install';
import { send_email, send_email_precheck } from '../api/send_email';

export const resellerApiRouter = express.Router();

resellerApiRouter.use(async (req: any, res: any, next) => {
  const resellerId = req.proxyParamsResellerId;
  if (
    req.session.adminRole !== 'superadmin' &&
    req.session.adminRole !== 'restricted_superadmin' &&
    !(await hasResellerOwnership(req, resellerId))
  ) {
    console.error('Unauthorized for reseller ' + resellerId);
    return res.status(401).end();
  }
  next();
});

// BANKS
resellerApiRouter.post('/insert-bank', insert_bank);
resellerApiRouter.post('/update-bank', update_bank);
resellerApiRouter.post('/delete-bank/:id', delete_bank);
resellerApiRouter.post('/deactivate-bank/:id', deactivate_bank);
resellerApiRouter.post('/reactivate-bank/:id', reactivate_bank);
resellerApiRouter.post('/resend-bank-setup-email', resend_bank_setup_email);

// ADMINS
resellerApiRouter.get('/reseller-admins', admins);
resellerApiRouter.post('/insert-reseller-admin', insert_admin);
resellerApiRouter.post('/delete-reseller-admin/:adminId', delete_admin);
resellerApiRouter.post(
  '/send_admin_invite_if_exists',
  inviteRateLimiter,
  sendAdminInviteAuthenticated,
);

// LICENCES
resellerApiRouter.get('/licences', (req, res) => get_licences(req, res, false));
resellerApiRouter.post('/licences-assign', (req, res) => licenceAssign(req, res, false));
resellerApiRouter.post('/licence-summary', (req, res) => licenceSummary(req, res, false));

// EXTRACTS (scoped to the banks of the reseller, see helpers/bankScope.ts)
resellerApiRouter.get('/extract-database', (req, res) => extract_database(req, res, false));
resellerApiRouter.get('/extract-emails-for-duplicate-passwords', (req, res) =>
  extract_emails_for_duplicate_passwords(req, res, false),
);
resellerApiRouter.get('/extract-emails-for-weak-passwords', (req, res) =>
  extract_emails_for_weak_passwords(req, res, false),
);
resellerApiRouter.get('/extract-emails-for-medium-passwords', (req, res) =>
  extract_emails_for_medium_passwords(req, res, false),
);
resellerApiRouter.get('/extract-emails-for-shared-device', (req, res) =>
  extract_emails_for_shared_device(req, res, false),
);
resellerApiRouter.get('/extract-emails-for-long-unused', (req, res) =>
  extract_emails_for_long_unused(req, res, false),
);
resellerApiRouter.get('/extract-emails-msi-install', (req, res) =>
  extract_emails_msi_install(req, res, false),
);

// SEND EMAILS
resellerApiRouter.post('/send-email-precheck', (req, res) => send_email_precheck(req, res, false));
resellerApiRouter.post('/send-email', (req, res) => send_email(req, res, false));
