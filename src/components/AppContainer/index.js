import {Component} from 'react'

import MusicDetails from '../MusicDetails'

import {
  MainContainer,
  BannerDiv,
  Heading,
  PlayListDiv,
  FlexRowContainer,
  Heading2,
  TrackList,
  SearchBox,
  InputField,
  Description,
  NoSongsDescription,
} from './styledComponents'

const noSongView = () => <NoSongsDescription>No Songs Found</NoSongsDescription>

class AppContainer extends Component {
  constructor(props) {
    super(props)
    this.state = {
      displayList: props.initialTracksList,
    }
  }

  onDeleteTrack = valueId => {
    const {displayList} = this.state
    const newList = displayList.filter(eachItem => eachItem.id !== valueId)
    this.setState({displayList: newList})
  }

  onUserInput = event => {
    const userSearch = event.target.value.toLowerCase()
    const {initialTracksList} = this.props
    if (userSearch !== '') {
      const filterList = initialTracksList.filter(eachItem =>
        eachItem.name.toLowerCase().includes(userSearch),
      )
      this.setState({displayList: filterList})
    } else {
      this.setState({displayList: initialTracksList})
    }
  }

  render() {
    const {displayList} = this.state
    return (
      <MainContainer>
        <BannerDiv>
          <div>
            <Heading>Ed Sheeran</Heading>
            <Description>Singer</Description>
          </div>
        </BannerDiv>
        <PlayListDiv>
          <FlexRowContainer>
            <Heading2>Songs Playlist</Heading2>
            <SearchBox>
              <InputField
                type="search"
                placeholder="Search"
                onChange={this.onUserInput}
              />
            </SearchBox>
          </FlexRowContainer>
          {displayList.length === 0 ? (
            noSongView()
          ) : (
            <TrackList>
              {displayList.map(eachItem => (
                <MusicDetails
                  key={eachItem.id}
                  itemDetails={eachItem}
                  onDeleteTrack={this.onDeleteTrack}
                />
              ))}
            </TrackList>
          )}
        </PlayListDiv>
      </MainContainer>
    )
  }
}

export default AppContainer
