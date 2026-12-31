import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@emotion/react';
import { BrowserRouter } from 'react-router-dom';
import { theme } from '@/styles/themes/theme';
import TeamNavigationTabs from './TeamNavigationTabs.component';

jest.mock('@/components', () => ({}));

const renderTabs = (teams?: string[]) => {
  window.history.replaceState({}, '', '/application?page=3&size=20');
  render(
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <TeamNavigationTabs teams={teams} />
      </ThemeProvider>
    </BrowserRouter>,
  );
};

describe('기수별 팀 탭', () => {
  it('17기 모집 팀으로 필터링하고 첫 페이지로 이동한다', () => {
    renderTabs(['Web', 'Server']);
    expect(screen.queryByLabelText('Spring tab')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Node tab')).not.toBeInTheDocument();
    userEvent.click(screen.getByLabelText('Server tab'));
    const query = new URLSearchParams(window.location.search);
    expect(query.get('team')).toBe('SERVER');
    expect(query.get('size')).toBe('20');
    expect(query.has('page')).toBe(false);
    userEvent.click(screen.getByLabelText('All tab'));
    expect(new URLSearchParams(window.location.search).has('team')).toBe(false);
  });

  it('16기 회원 활동에는 기존 플랫폼을 유지한다', () => {
    renderTabs();
    expect(screen.getByLabelText('Spring tab')).toBeInTheDocument();
    expect(screen.getByLabelText('Node tab')).toBeInTheDocument();
    expect(screen.queryByLabelText('Server tab')).not.toBeInTheDocument();
  });
});
