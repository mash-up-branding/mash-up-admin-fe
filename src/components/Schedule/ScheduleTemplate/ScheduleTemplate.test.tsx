import React, { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@emotion/react';
import { FormProvider, useForm } from 'react-hook-form';
import { RecoilRoot } from 'recoil';
import { theme } from '@/styles/themes/theme';
import { $me, $teams } from '@/store';
import { MemberPositionType } from '@/types';
import { ScheduleFormValues, ScheduleType } from '@/utils';
import ScheduleTemplate from './ScheduleTemplate.component';

jest.mock('lodash-es/unescape', () => jest.fn());

const TEAMS_17TH = ['Design', 'Android', 'iOS', 'Web', 'Server'].map((name, index) => ({
  name,
  teamId: index + 1,
  createdAt: '',
  createdBy: '',
  updatedAt: '',
  updatedBy: '',
}));

const Form = ({ children }: { children: ReactNode }) => {
  const methods = useForm<ScheduleFormValues>({
    defaultValues: { scheduleType: ScheduleType.PLATFORM, sessions: [] },
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const renderWithPosition = (position: MemberPositionType) =>
  render(
    <RecoilRoot
      initializeState={({ set }) => {
        set($me, {
          accessToken: 'test',
          adminMember: { adminMemberId: 1, username: 'admin', phoneNumber: '', position },
        });
        set($teams, TEAMS_17TH);
      }}
    >
      <ThemeProvider theme={theme}>
        <Form>
          <ScheduleTemplate />
        </Form>
      </ThemeProvider>
    </RecoilRoot>,
  );

const PLATFORMS = ['Design', 'Android', 'iOS', 'Web'];

describe('스케줄 플랫폼 선택지', () => {
  it('전체 관리 계정은 모든 플랫폼을 선택할 수 있다', () => {
    renderWithPosition('MASHUP_LEADER');
    PLATFORMS.forEach((name) => expect(screen.getByText(name)).toBeInTheDocument());
  });

  it('플랫폼 계정은 자기 플랫폼만 선택할 수 있다', () => {
    renderWithPosition('iOS_LEADER');
    expect(screen.getByText('iOS')).toBeInTheDocument();
    ['Design', 'Android', 'Web'].forEach((name) =>
      expect(screen.queryByText(name)).not.toBeInTheDocument(),
    );
  });

  it('일정 API가 지원하지 않는 Server 계정은 다른 플랫폼을 선택할 수 없다', () => {
    renderWithPosition('SERVER_LEADER');
    [...PLATFORMS, 'Server'].forEach((name) =>
      expect(screen.queryByText(name)).not.toBeInTheDocument(),
    );
  });
});
