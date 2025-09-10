import { Component } from "react";
import useBreedList from "./useBreeList";

class Carousel extends Component {
    state = {
        active: 0,
        name: "Luna",
    }

    static defaultProps = {
        images: ["https://pets-images.dev-apis/pets/none.jpg"],
        breedList: [],
    }

    componentDidUpdate() {
        console.log("Carousel updated");
    }

    getSnapshotBeforeUpdate = (previousProps, previousState) => {
        console.log("state before updating: " + JSON.stringify(previousState));
        console.log("state after  updating: " + JSON.stringify(this.state));

        
        console.log("props before updating: " + JSON.stringify(previousProps));
        console.log("props after  updating: " + JSON.stringify(this.props));
        return null;
    }

    componentDidMount = () => {
        console.log("Carousel mounted");
        console.log(this);
    }

    handleIndexClick = (e) => {
        console.log(this);
        this.setState( {
            active: +e.target.dataset.index
        })
    }

    render () {
        const { active } = this.state;
        const { images } = this.props; // from the tag: <Carousel images={pet.images} />

        return (
            <div className="carousel">
                <img src={images[active]} alt="animal hero" />
                <div className="carousel-smaller">
                    {images.map((photo, index) => (
                        // eslint-disable-next-line
                        <img
                            onClick={this.handleIndexClick}
                            data-index={index}
                            key={photo}
                            src={photo} 
                            className={index === active ? "active" : ""}
                            alt="animal thumbnail"
                         />
                    ))}
                    {this.breedList?.map( (breed) => (
                        <div key={breed}>{breed}</div>
                    ))}
                </div>
            </div>
        )
    }
}

// in order to use hooks or useQuery:
export function CarouselParent( {animal}) {
    const {breedList} = useBreedList(animal);

    return <Carousel breedList={breedList} />
}
// then use it accordingly
export default Carousel