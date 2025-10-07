import { useOrderContext } from "@/context/OrderContext"
import { useSuccessMessage } from "@/hooks/useSuccessMessage"
import SubmitButton from "../SubmitButton"
import styled from "styled-components"
import { theme } from "@/theme/theme"
import CategoryPreview from "./CategoryPreview"
import TextInput from "@/components/reusable-ui/TextInput"
import SelectInput from "@/components/reusable-ui/SelectInput"
import { getCategorySelectInputConfig, getCategoryTextInputsConfig } from "./categoryFormConfig"
import { useRef } from "react"
import { useParams } from "react-router-dom"

export default function CategoryAddForm() {
  // state
  const { newCategory, setNewCategory } = useOrderContext()
  const { isSubmitted } = useSuccessMessage()

  //@ts-ignore
  const { username } = useParams()
  const labelInputRef = useRef<HTMLInputElement>(null)

  // comportements
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // if (!username) return
    // const newProductToAdd = {
    //   ...newProduct,
    //   id: crypto.randomUUID(),
    //   price: replaceFrenchCommaWithDot(newProduct.price),
    // }
    // handleAdd(newProductToAdd, username)
    // setNewProduct(EMPTY_PRODUCT)
    // displaySuccessMessage()
  }

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = event.target
    console.log("name: ", name)
    console.log("value: ", value)
    setNewCategory({ ...newCategory, [name]: value })
  }

  const [labelFieldConfig] = getCategoryTextInputsConfig(newCategory)
  const [colorFieldConfig, iconFieldConfig] = getCategorySelectInputConfig(newCategory)

  // affichage
  return (
    <CategoryFormStyled onSubmit={handleSubmit}>
      <CategoryPreview
        id={newCategory.id}
        label={newCategory.label}
        color={newCategory.color}
        iconName={newCategory.iconName}
        className="category-preview"
      />
      <TextInput
        {...labelFieldConfig}
        onChange={handleChange}
        version="minimalist"
        ref={labelInputRef}
      />
      <SelectInput
        {...colorFieldConfig}
        options={colorFieldConfig.options}
        onChange={handleChange}
      />
      <SelectInput
        {...iconFieldConfig}
        id={iconFieldConfig.id}
        options={iconFieldConfig.options}
        className={iconFieldConfig.className}
        onChange={handleChange}
      />
      <div className="form-footer">
        <SubmitButton
          isSubmitted={isSubmitted}
          label="Créer une nouvelle catégorie"
          submitMessage="Nouvelle catégorie créée"
        />
      </div>
      <SubmitButton isSubmitted={isSubmitted} />
    </CategoryFormStyled>
  )
}

const CategoryFormStyled = styled.form`
  /* border: 2px solid black; */
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-template-rows: repeat(4, 1fr);
  height: 100%;
  width: 100%;
  grid-column-gap: 20px;
  grid-row-gap: 8px;

  // je rajoute cette classe pour conserver une border gris en haut et en bas quand y'a rien renseigné en label dans le form
  // mais faudra s'arranger pour dégager ce cadre
  .category-preview {
    grid-column: 1/2;
    border: 1px solid ${theme.colors.greyLight};
    border-radius: ${theme.borderRadius.round};
  }

  .category-label {
    // pour ajuster l'icone, je sais pas pourquoi il ne suit pas le même style de marginHorizontal que .icon dans TextInput de base.
    /* .icon {
      margin-left: 15px;
      margin-right: 15px;
    } */
  }

  .form-footer {
    /* background: green; */
    grid-area: 4 / -2 / -1 / -1;
    display: flex;
    align-items: center;
    position: relative;
    top: 3px;
  }
`
