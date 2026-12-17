import { andBankScope } from '../helpers/bankScope';
import { db } from '../helpers/db';
import { logError } from '../helpers/logger';

export const extract_emails_for_medium_passwords = async (
  req: any,
  res: any,
  isSuperadminPage: boolean,
): Promise<void> => {
  try {
    const nb = parseInt(req.query.minMedium, 10) || 1;
    const params: any[] = [nb];
    const dbRes = await db.query(
      `SELECT email FROM users WHERE nb_accounts_medium >= $1${andBankScope(req, isSuperadminPage, 'bank_id', params)}`,
      params,
    );
    res.status(200).send(dbRes.rows.map((u) => u.email));
  } catch (e) {
    logError('extract_emails_for_medium_passwords', e);
    res.status(400).end();
  }
};
