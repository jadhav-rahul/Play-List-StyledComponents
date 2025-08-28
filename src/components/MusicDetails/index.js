import {
  ListItem,
  MusicImg,
  Description2,
  MusicType,
  TrackInfo,
  DelButton,
} from './styledComponents'

const MusicDetails = props => {
  const {itemDetails, onDeleteTrack} = props

  const delTrack = id => {
    onDeleteTrack(id)
  }

  return (
    <ListItem>
      <MusicImg alt="track" src={itemDetails.imageUrl} />
      <TrackInfo>
        <Description2>{itemDetails.name}</Description2>
        <MusicType>{itemDetails.genre}</MusicType>
      </TrackInfo>
      <Description2>{itemDetails.duration}</Description2>
      <DelButton
        type="button"
        data-testid="delete"
        onClick={() => delTrack(itemDetails.id)}
      >
        x
      </DelButton>
    </ListItem>
  )
}

export default MusicDetails
