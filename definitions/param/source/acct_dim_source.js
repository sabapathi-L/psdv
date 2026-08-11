const source = {
    project_id: "asc-ahnat-dataplace-sbx",
    src_dataset: "peoplesoft_fin_ingest",
    table_name: "ps_gl_account_tbl",

    src_cd_bk: "'PSFTONE'",
    domain_code: "'NTRL_ACCT'",

    dk: [
        "'PSFTONE'",
        "'NTRL_ACCT'",
        "account",
        "setid",
        "effdt",
        "CURRENT_TIMESTAMP()"
    ],

    bk: [
        "'PSFTONE'",
        "'NTRL_ACCT'",
        "account",
        "setid",
        "effdt"
    ],

    bk_hash: [
        "'PSFTONE'",
        "'NTRL_ACCT'",
        "account",
        "effdt"
    ],

    hashdiff: [
        "account",
        "account_type",
        "eff_status",
        "descr"
    ],

    columns: {
        account: "acct_nm",
        account_type: "acct_type_cd",
        effdt: "eff_fm_dt",
        descr: "ntrl_acct_seg_val_descr"
    }
};

module.exports = { source };

