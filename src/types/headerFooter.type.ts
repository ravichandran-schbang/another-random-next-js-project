export interface NavMenusProps {
    title: string | null;
    link: string | null;
    child_menus: Array<{}>;
}


export interface HeaderProps {
    header_logo: {
        link: string | null;
        image: {
            url: string | null;
        }
    },
    nav_menus: NavMenusProps[];
    header_cta: string | null;
    hearder_scroll_text: Array<{
        text: string | null;
    }>
}

export interface FooterMenusProps {
    title: string | null;
    link: string | null;
    sub_menus: Array<{
        title: string | null;
        link: string | null;
    }>
}

export interface FooterProps {
    copy_rights: string | null;
    footer_logo_section: {
        text: string | null;
        logo_redirection: string | null;
        footer_logo: {
            url: string | null;
        }
        contact_us: Array<{
            text: string | null;
            image: {
                url: string | null;
            }
        }>
    }
    footer_menus: FooterMenusProps[];
    footer_socials: Array<{
        title: string | null;
        link: string | null;
        icon: {
            url: string | null;
        }
    }>
    hygiene_menus: Array<{
        title: string | null;
        link: string | null;
    }>
    subscribe_form: {
        title: string | null;
        description: string | null;
        form_input_label: string | null;
        icon: {
            url: string | null;
        }
    }
}

export interface DataProps {
    header: HeaderProps;
    footer: FooterProps;
}