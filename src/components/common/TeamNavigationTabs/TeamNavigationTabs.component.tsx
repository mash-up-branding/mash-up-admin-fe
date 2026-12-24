import React from 'react';
import { useSearchParams } from 'react-router-dom';
import * as Styled from './TeamNavigationTabs.styled';

const MEMBER_PLATFORMS = ['Design', 'Android', 'iOS', 'Web', 'Node', 'Spring'];

interface TeamNavigationTabsProps {
  allAltText?: string;
  teams?: string[];
}

const TeamNavigationTabs = ({ allAltText, teams = MEMBER_PLATFORMS }: TeamNavigationTabsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleClickTab = (teamParam: string) => {
    if (teamParam) {
      searchParams.set('team', teamParam);
      searchParams.delete('page');
    } else {
      searchParams.delete('team');
    }
    setSearchParams(searchParams);
  };

  return (
    <Styled.Tabs>
      {['All', ...teams].map((team) => {
        const teamParam = team === 'All' ? '' : team.toUpperCase();
        const active =
          team === 'All' ? !searchParams.has('team') : searchParams.get('team') === teamParam;
        const isAllAltText = team === 'All' && !!allAltText;
        return (
          <Styled.Tab
            key={team}
            role="link"
            aria-label={`${team} tab`}
            aria-current={active}
            active={active}
            isAllAltText={isAllAltText}
            onClick={() => handleClickTab(teamParam)}
          >
            {isAllAltText ? allAltText : team}
          </Styled.Tab>
        );
      })}
    </Styled.Tabs>
  );
};

export default TeamNavigationTabs;
