import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import { Banner, Button } from '@patternfly/react-core';
import TimesIcon from '@patternfly/react-icons/dist/esm/icons/times-icon';
import { useState } from 'react';
import { ExternalLink } from 'src/components';
import './announcement-banner.scss';

// Top-level announcement banner for galaxy.ansible.com (community mode only).
//
// Whenever the announcement changes, bump BANNER_ID so that users who
// dismissed the previous announcement see the new one.
const BANNER_ID = 'community-announcement-2';
const DISMISSED_KEY = `ansible-galaxy.announcement-banner.${BANNER_ID}`;

const readDismissed = (): boolean => {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === 'true';
  } catch {
    // localStorage unavailable (e.g. cookies disabled) - keep showing
    return false;
  }
};

export const AnnouncementBanner = () => {
  const [dismissed, setDismissed] = useState<boolean>(readDismissed);

  if (!IS_COMMUNITY || dismissed) {
    return null;
  }

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, 'true');
    } catch {
      // localStorage unavailable - hide for this session only
    }

    setDismissed(true);
  };

  return (
    <Banner
      className='hub-announcement-banner'
      screenReaderText={t`Announcement`}
      variant='gold'
    >
      <span className='hub-announcement-banner__text'>
        <Trans>
          We completed our inspection of the entirety of artifacts in the Ansible Community Galaxy production database, including collections and roles. We compared these artifacts against on-disk copies and checksums to assess the integrity of stored files, and we did not observe any evidence of data corruption or tampering. Based on this completed review, we have resumed Ansible Community Galaxy to service with limited functionality as we work to complete our review. For updates see the{' '}
          <ExternalLink href='https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041'>
            Ansible Forum
          </ExternalLink>
          .
        </Trans>
      </span>
      <Button
        aria-label={t`Close announcement`}
        className='hub-announcement-banner__close'
        onClick={dismiss}
        variant='plain'
      >
        <TimesIcon aria-hidden />
      </Button>
    </Banner>
  );
};
